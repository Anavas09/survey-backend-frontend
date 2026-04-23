import {
  readConfigFile,
  sys,
  formatDiagnostic,
  parseJsonConfigFileContent,
  createProgram,
  getPreEmitDiagnostics,
  formatDiagnostics,
} from "typescript";
import * as path from "path";

// Read stdin
async function readInput() {
  const chunks = [];
  for await (const chunk of process.stdin) {
    chunks.push(chunk);
  }
  return JSON.parse(Buffer.concat(chunks).toString());
}

function runTypeCheck(configPath) {
  // Parse the tsconfig.json file
  const configFile = readConfigFile(configPath, sys.readFile);
  if (configFile.error) {
    console.error(
      formatDiagnostic(configFile.error, {
        getCanonicalFileName: (x) => x,
        getCurrentDirectory: sys.getCurrentDirectory,
        getNewLine: () => sys.newLine,
      }),
    );
    return;
  }

  // Parse the configuration
  const parseConfigHost = {
    fileExists: sys.fileExists,
    readFile: sys.readFile,
    readDirectory: sys.readDirectory,
    getCurrentDirectory: sys.getCurrentDirectory,
    onUnRecoverableConfigFileDiagnostic: () => {},
  };

  const parsed = parseJsonConfigFileContent(
    configFile.config,
    parseConfigHost,
    path.dirname(configPath),
  );

  // Override to ensure no emit
  const compilerOptions = {
    ...parsed.options,
    noEmit: true,
  };

  // Create the program
  const program = createProgram(parsed.fileNames, compilerOptions);

  // Get all diagnostics
  const allDiagnostics = getPreEmitDiagnostics(program);

  // Format and display diagnostics
  if (allDiagnostics.length > 0) {
    const formatHost = {
      getCanonicalFileName: (path) => path,
      getCurrentDirectory: sys.getCurrentDirectory,
      getNewLine: () => sys.newLine,
    };

    const formattedDiagnostics = formatDiagnostics(allDiagnostics, formatHost);
    return formattedDiagnostics; // Type check failed
  }

  return null; // Type check passed
}

function findTsConfig(startDir) {
  let dir = startDir;
  while (true) {
    const candidate = path.join(dir, "tsconfig.json");
    if (sys.fileExists(candidate)) {
      return candidate;
    }
    const parent = path.dirname(dir);
    if (parent === dir) return null; // Llegó a la raíz
    dir = parent;
  }
}

async function main() {
  const input = await readInput();
  const file = input.tool_response?.filePath || input.tool_input?.file_path;

  // Only check TypeScript files
  if (!file || !/\.(ts|tsx)$/.test(file)) {
    process.exit(0);
  }

  // Buscar tsconfig.json desde el directorio del archivo editado
  const projectDir = path.dirname(path.resolve(file));
  const tsconfigPath = findTsConfig(projectDir);

  if (!tsconfigPath) {
    process.exit(0); // Sin tsconfig, no hacer nada
  }

  const typeChecks = runTypeCheck(tsconfigPath);
  if (typeChecks) {
    console.error(typeChecks);
    process.exit(2);
  }
}

main();
