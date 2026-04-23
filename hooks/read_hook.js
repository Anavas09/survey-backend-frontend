async function main() {
  const chunks = [];
  for await (const chunk of process.stdin) {
    chunks.push(chunk);
  }
  const toolArgs = JSON.parse(Buffer.concat(chunks).toString());

  // readPath is the path to the file that Claude is trying to read
  const readPath =
    toolArgs.tool_input?.file_path || toolArgs.tool_input?.path || "";

  // TODO: ensure Claude isn't trying to read the .env file
  if(readPath.includes(".env")) {
    console.error("❌ Attempt to read .env file blocked");
    process.exit(2);
  }

  // For demonstration, we just log the path and return it as the tool output
  console.log(`✅ Read hook executed. File path: ${readPath}`);

  // Output the result as JSON to stdout
  const output = {
    tool_output: {
      file_path: readPath,
      content: `Content of ${readPath} would be here.`
    }
  };
  console.log(JSON.stringify(output));
}

main();
