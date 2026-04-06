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
import { TextObjectType, BlockType } from '@rocket.chat/apps-engine/definition/uikit/blocks';

export class StatusUpdateCmd2 implements ISlashCommand {
    public command = 'st2';
    public i18nParamsExample: string = '';
    public i18nDescription: string = '';
    public providesPreview: boolean = false;

    public async executor(context: SlashCommandContext, read: IRead, modify: IModify, http: IHttp, persis: IPersistence): Promise<void> {
        const triggerId = context.getTriggerId();
        const user = context.getSender();

        if (!triggerId) return;

        const block = modify.getCreator().getBlockBuilder();

        block.addInputBlock({
            blockId: 'my_block',
            label: { type: TextObjectType.PLAINTEXT, text: 'Enter anything' },
            element: block.newPlainTextInputElement({
                actionId: 'my_input',
            })
        });

        await modify.getUiController().openSurfaceView({
            id: 'my_modal',
            type: 'modal',
            title: { type: TextObjectType.PLAINTEXT, text: 'Test Input' },
            blocks: block.getBlocks(),
            submit: { type: TextObjectType.PLAINTEXT, text: 'Submit', actionId: 'submit' },
        } as any, { triggerId }, user);
    }
}