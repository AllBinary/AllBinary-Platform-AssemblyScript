/*
 *
 * AllBinary Open License Version 1
 * Copyright (c) 2011 AllBinary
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
// package org.allbinary.game.score
// import javax.microedition.lcdui.Command
// import org.allbinary.J2MEUtil
// import org.allbinary.logic.communication.log.LogUtil

@global export class HighScoreCommandsBaseFactory extends JObject {

    jclassName(): string {
        return "org.allbinary.game.score.HighScoreCommandsBaseFactory";
    }
    logUtil: LogUtil | null = null;
    HIGH_SCORE_COMMANDS: StaticArray<Command | null> | null = null;

    jfields_HighScoreCommandsBaseFactory(): void {
    this.logUtil = LogUtil.getInstance();
    
    }
    

    jinit_HighScoreCommandsBaseFactory_1(HIGH_SCORE_COMMANDS: StaticArray<Command | null> | null): HighScoreCommandsBaseFactory {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        this.jfields_HighScoreCommandsBaseFactory();
        this.HIGH_SCORE_COMMANDS = HIGH_SCORE_COMMANDS;
        return this;
    }
    

    isHighScoreCommand(command: Command | null): bool {
        if (JThrowable.pending !== null) return false;
        for (let index: i32 = this.HIGH_SCORE_COMMANDS!.length - 1; index >= 0; index--) {
            if (command == JArrays.get(this.HIGH_SCORE_COMMANDS, index)) { if (JThrowable.pending !== null) return false;
                return true;
            } if (JThrowable.pending !== null) return false;
        } if (JThrowable.pending !== null) return false;
        return false;
    }
    

    getIndex(command: Command | null): i32 {
        if (JThrowable.pending !== null) return 0;
        for (let index: i32 = this.HIGH_SCORE_COMMANDS!.length - 1; index >= 0; index--) {
            if (command == JArrays.get(this.HIGH_SCORE_COMMANDS, index)) { if (JThrowable.pending !== null) return 0;
                return index;
            } if (JThrowable.pending !== null) return 0;
        } if (JThrowable.pending !== null) return 0;
        { JThrowable.raise(new JException().jinit_JException_1("No Such Command")); return 0; }
        return 0;
    }
}

