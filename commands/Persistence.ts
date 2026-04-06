import {
    IHttp,
    IModify,
    IPersistence,
    IRead,
} from '@rocket.chat/apps-engine/definition/accessors';
import {
    ISlashCommand,
    SlashCommandContext,
} from '@rocket.chat/apps-engine/definition/slashcommands';
import {
    RocketChatAssociationModel,
    RocketChatAssociationRecord,
} from '@rocket.chat/apps-engine/definition/metadata';

export class Persistence implements ISlashCommand {
    public command = 'pt2';
    public i18nParamsExample: string = '';
    public i18nDescription: string = '';
    public providesPreview: boolean = false;

   
    public associations: Array<RocketChatAssociationRecord> = [
        new RocketChatAssociationRecord(RocketChatAssociationModel.MISC, 'pt2_counter'),
    ];

    public async executor(context: SlashCommandContext, read: IRead, modify: IModify, http: IHttp, persis: IPersistence): Promise<void> {
        const user = context.getSender();
        const room = context.getRoom();

        // 1. READ the current count from persistence
        const persistenceRead = read.getPersistenceReader();
        const records: any = await persistenceRead.readByAssociations(this.associations);

        // 2. if no record exists yet, start from 0
        const currentCount = records.length ? records[0].count : 0;

        // 3. increment it
        const newCount = currentCount + 1;

        // 4. SAVE the new count back to persistence
        await persis.updateByAssociations(this.associations, { count: newCount }, true);

        // 5. print it in chat
        const msg = modify.getCreator().startMessage()
            .setRoom(room)
            .setText(`/pt2 has been used ${newCount} times!`);

        await modify.getCreator().finish(msg);
    }
}