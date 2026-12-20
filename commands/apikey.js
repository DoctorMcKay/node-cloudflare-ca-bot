const CLI = require('../components/cli-prompt.js');
const Files = require('../components/files.js');

exports.execute = function(flags, cliKey) {
	console.log('Create a Cloudflare API token that has Edit permission for "Zone SSL & Certificates".');
	CLI.question("Cloudflare API Token: ", (key) => {
		let config = Files.getConfig();
		config.cloudflareApiKey = key;
		Files.saveConfig();

		console.log("API key saved");
	}, cliKey);
};
