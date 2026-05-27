import chalk from "chalk";


// Success Log
export const logSuccess = (
  message: string
) => {
  console.log(
    chalk.green(
      `✅ SUCCESS: ${message}`
    )
  );
};


// Error Log
export const logError = (
  message: string
) => {
  console.log(
    chalk.red(
      `❌ ERROR: ${message}`
    )
  );
};


// Warning Log
export const logWarning = (
  message: string
) => {
  console.log(
    chalk.yellow(
      `⚠️ WARNING: ${message}`
    )
  );
};


// Info Log
export const logInfo = (
  message: string
) => {
  console.log(
    chalk.blue(
      `ℹ️ INFO: ${message}`
    )
  );
};