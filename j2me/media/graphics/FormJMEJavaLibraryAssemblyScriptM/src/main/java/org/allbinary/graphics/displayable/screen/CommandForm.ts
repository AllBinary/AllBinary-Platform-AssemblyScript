/*
 * 
 * AllBinary Open License Version 1 
 * Copyright (c) 2002 AllBinary 
 *  
 * By agreeing to this license you and any business entity you represent are 
 * legally bound to the AllBinary Open License Version 1 legal agreement. 
 *  
 * You may obtain the AllBinary Open License Version 1 legal agreement from 
 * AllBinary or the root directory of AllBinary's AllBinary Platform repository. 
 *  
 * Created By: Travis Berthelot 
 *   
 */
// Generated Code Do Not Modify
// package org.allbinary.graphics.displayable.screen
// import javax.microedition.lcdui.Command
// import javax.microedition.lcdui.CommandListener
// import javax.microedition.lcdui.Form
// import javax.microedition.lcdui.NullCommandListener
// import org.allbinary.canvas.Processor
// import org.allbinary.game.displayable.canvas.MenuListener
// import org.allbinary.graphics.color.BasicColor
// import org.allbinary.graphics.color.BasicColorFactory
// import org.allbinary.graphics.displayable.command.MyCommandInterface
// import org.allbinary.logic.NullUtil
// import org.allbinary.logic.communication.log.LogUtil
// import org.allbinary.logic.string.StringUtil
// import org.allbinary.string.CommonStrings
// import org.allbinary.logic.StdUtil
// import org.allbinary.util.ABStack

@global export class CommandForm extends Form implements MyCommandInterface, MenuListener {

    jclassName(): string {
        return "org.allbinary.graphics.displayable.screen.CommandForm";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (CommandForm.jclinitDone) return;
        const jsaved = JThrowable.take(); CommandForm.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        CommandForm.jclinitDone = true;
        CommandForm.jclinit_NULL_COMMAND_FORM(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_NULL_COMMAND_FORM: Object | null = null;
    static get NULL_COMMAND_FORM(): Object | null {
        CommandForm.jclinit();
        return CommandForm.jv_NULL_COMMAND_FORM;
    }
    static set NULL_COMMAND_FORM(value: Object | null) {
        CommandForm.jclinit();
        CommandForm.jv_NULL_COMMAND_FORM = value;
    }
    static jclinit_NULL_COMMAND_FORM(): void {
        CommandForm.jv_NULL_COMMAND_FORM = jnp<NullUtil | null>(NullUtil.getInstance()).NULL_OBJECT;
    }
    logUtil: LogUtil | null = null;
    commonStrings: CommonStrings | null = null;
    repaintProcessor: Processor | null = null;
    commandStack: ABStack | null = null;

    jfields_CommandForm(): void {
    this.logUtil = LogUtil.getInstance();
    this.commonStrings = CommonStrings.getInstance();
    this.repaintProcessor = jnp<ScreenRepaintProcessorFactory | null>(ScreenRepaintProcessorFactory.getInstance()).create(this);
    
    }
    

    static getNullCommandForm(): CommandForm | null {
        if (JThrowable.pending !== null) return null;
        if (CommandForm.NULL_COMMAND_FORM == changetype<Object | null>(jnp<NullUtil | null>(NullUtil.getInstance()).NULL_OBJECT)) { if (JThrowable.pending !== null) return null;
            { const jt = new CommandForm().jinit_CommandForm_4(NullCommandListener.NULL_COMMAND_LISTENER, jnp<StringUtil | null>(StringUtil.getInstance()).EMPTY_STRING, jnp<BasicColorFactory | null>(BasicColorFactory.getInstance()).BLACK, jnp<BasicColorFactory | null>(BasicColorFactory.getInstance()).WHITE); if (JThrowable.pending !== null) return null; CommandForm.NULL_COMMAND_FORM = jt; }; if (JThrowable.pending !== null) return null;
        } if (JThrowable.pending !== null) return null;
        return changetype<CommandForm | null>(CommandForm.NULL_COMMAND_FORM);
    }
    

    jinit_CommandForm_4(commandListener: CommandListener | null, formTitle: string | null, backgrounBasicColor: BasicColor | null, foregroundBasicColor: BasicColor | null): CommandForm {
        if (JThrowable.pending !== null) return this;
        super.jinit_Form_1(formTitle);
        this.jfields_CommandForm();
        { const jt = jnp<StdUtil | null>(StdUtil.getInstance()).createStack(); if (JThrowable.pending !== null) return this; this.commandStack = jt; }; if (JThrowable.pending !== null) return this;
        do {
            jnn(this.repaintProcessor).process(); if (JThrowable.pending !== null) break;
        } while (false); if (JThrowable.pending != null && JThrowable.pending !== JThrowable.RETURN_SIGNAL) {
            let e: JException | null = changetype<JException | null>(JThrowable.take());
            this.logUtil!.put(this.commonStrings!.EXCEPTION, this, this.commonStrings!.CONSTRUCTOR, e); if (JThrowable.pending !== null) return this;
        } if (JThrowable.pending !== null) return this;
        return this;
    }
    

    initCommands(cmdListener: CommandListener | null): void {
    }
    

    open(): void {
        if (JThrowable.pending !== null) return;
        this.logUtil!.putF(this.commonStrings!.START, this, "open"); if (JThrowable.pending !== null) return;
    }
    

    close(): void {
        if (JThrowable.pending !== null) return;
        this.logUtil!.putF(this.commonStrings!.START, this, this.commonStrings!.CLOSE); if (JThrowable.pending !== null) return;
    }
    

    update(): void {
        if (JThrowable.pending !== null) return;
        this.repaintProcessor!.process(); if (JThrowable.pending !== null) return;
    }
    

    getSourceId(): i32 {
        return 0;
    }
    

    addCommand(command: Command | null): void {
        if (JThrowable.pending !== null) return;
        this.commandStack!.push(command); if (JThrowable.pending !== null) return;
        super.addCommand(command); if (JThrowable.pending !== null) return;
    }
    

    removeAllCommands(): void {
        if (JThrowable.pending !== null) return;
        let size: i32 = this.commandStack!.size(); if (JThrowable.pending !== null) return;
        for (let index: i32 = 0; index < size; index++) {
            super.removeCommand(changetype<Command | null>(this.commandStack!.pop())); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
}

