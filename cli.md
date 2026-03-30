
git rm --cached app





```js

const spinner = ora(chalk.blue(`Sending usdc to ${recipient.name}...`)).start();
spinner.succeed(chalk.green.bold(`sent!`));
console.log(chalk.white(`  ${chalk.green.bold('✓')} Amount:      ${chalk.gray('0.5 USDC')}`));
console.log(chalk.white(`  ${chalk.green.bold('✓')} Transaction: ${chalk.blue.bold(_send.signature)}`));
console.log(chalk.white.dim(`  ${chalk.green.bold('✓')} Commitment:  ${chalk.cyan.bold(commitmentHash.toString('hex').substring(0, 20) + '...')}`));
console.log('\n\n')


spinner.fail(chalk.red.bold(`❌ Failed to send to ${recipient.name}`));

        setTimeout(() => {
spinner.color = 'gray';
spinner.text = 'Loading rainbows';
}, 1000);


const spinner = ora(`Loading ${chalk.red('unicorns')}`).start();
        for (let i=0; i<10; i++) {
           // const spinner = ora(chalk.blue(`Sending usdc to Marks...`)).start();
            // setTimeout(()=>{},1000)
            // spinner.succeed(chalk.green.bold(`sent!`));
            // console.log(chalk.white(`  ${chalk.green.bold('✓')} Amount:      ${chalk.gray('0.5 USDC')}`));
            // console.log(chalk.white(`  ${chalk.green.bold('✓')} Transaction: ${chalk.blue.bold('0xfff...')}`));
            // console.log(chalk.white.dim(`  ${chalk.green.bold('✓')} Commitment:  ${chalk.cyan.bold('...')}`));
            // console.log('\n')

          
        }



        const response = await prompt([
  {
    type: 'input',
    name: 'name',
    message: 'What is your name?'
  },
  {
    type: 'input',
    name: 'username',
    message: 'What is your username?'
  }
]);

console.log(response); 


const prompt = new Confirm({
  name: 'question',
  message: 'Did you like enquirer?'
});

prompt.run()
  .then(answer => console.log('Answer:', answer));





```