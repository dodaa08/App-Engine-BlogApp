import {
    IAppAccessors,
    ILogger,
    IConfigurationExtend
} from '@rocket.chat/apps-engine/definition/accessors';
import { App } from '@rocket.chat/apps-engine/definition/App';
import { IAppInfo } from '@rocket.chat/apps-engine/definition/metadata';
import { StatusUpdateCmd } from './commands/StatusUpdateCmd';
import { StatusUpdateCmd2 } from './commands/StatusUpdateCmd2';
import { SettingType } from '@rocket.chat/apps-engine/definition/settings';
import { Persistence } from './commands/Persistence';


export class HelloWorldApp extends App  {
    constructor(info: IAppInfo, logger: ILogger, accessors: IAppAccessors) {
        super(info, logger, accessors);
        this.getLogger().debug('Hello, World!');
    }

    public async extendConfiguration(configuration: IConfigurationExtend) {
        configuration.slashCommands.provideSlashCommand(new StatusUpdateCmd());
        configuration.slashCommands.provideSlashCommand(new StatusUpdateCmd2());
        configuration.slashCommands.provideSlashCommand(new Persistence());

       await configuration.settings.provideSetting({
        id: 'github_token',
        type: SettingType.STRING,
        i18nLabel: 'GitHub API Token',
        packageValue: '',
        required: true,
        public: false,
       });
}

}
