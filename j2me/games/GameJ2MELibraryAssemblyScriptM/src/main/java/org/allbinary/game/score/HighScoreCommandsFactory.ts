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

@global export class HighScoreCommandsFactory extends HighScoreCommandsBaseFactory {

    jclassName(): string {
        return "org.allbinary.game.score.HighScoreCommandsFactory";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (HighScoreCommandsFactory.jclinitDone) return;
        const jsaved = JThrowable.take(); HighScoreCommandsFactory.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        HighScoreCommandsFactory.jclinitDone = true;
        HighScoreCommandsFactory.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: HighScoreCommandsFactory | null = null;
    static get instance(): HighScoreCommandsFactory | null {
        HighScoreCommandsFactory.jclinit();
        return HighScoreCommandsFactory.jv_instance;
    }
    static set instance(value: HighScoreCommandsFactory | null) {
        HighScoreCommandsFactory.jclinit();
        HighScoreCommandsFactory.jv_instance = value;
    }
    static jclinit_instance(): void {
        HighScoreCommandsFactory.jv_instance = new HighScoreCommandsFactory().jinit_HighScoreCommandsFactory_0();
    }
    

    static getInstance(): HighScoreCommandsFactory | null {
        return HighScoreCommandsFactory.instance;
    }
    

    jinit_HighScoreCommandsFactory_0(): HighScoreCommandsFactory {
        if (JThrowable.pending !== null) return this;
        super.jinit_HighScoreCommandsBaseFactory_1(StaticArray.fromArray<Command | null>([jnp<HighScoreCommands | null>(HighScoreCommands.getInstance()).PERSONAL, jnp<HighScoreCommands | null>(HighScoreCommands.getInstance()).WORLD])); if (JThrowable.pending !== null) return this;
        return this;
    }
}

