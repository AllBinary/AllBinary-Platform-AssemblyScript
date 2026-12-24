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
// package org.allbinary.game.score.remote

@global export class RemoteHighScoresProcessorFactory extends JObject {

    jclassName(): string {
        return "org.allbinary.game.score.remote.RemoteHighScoresProcessorFactory";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (RemoteHighScoresProcessorFactory.jclinitDone) return;
        const jsaved = JThrowable.take(); RemoteHighScoresProcessorFactory.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        RemoteHighScoresProcessorFactory.jclinitDone = true;
        RemoteHighScoresProcessorFactory.jclinit_SINGLETON(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_SINGLETON: RemoteHighScoresProcessorInterface | null = null;
    static get SINGLETON(): RemoteHighScoresProcessorInterface | null {
        RemoteHighScoresProcessorFactory.jclinit();
        return RemoteHighScoresProcessorFactory.jv_SINGLETON;
    }
    static set SINGLETON(value: RemoteHighScoresProcessorInterface | null) {
        RemoteHighScoresProcessorFactory.jclinit();
        RemoteHighScoresProcessorFactory.jv_SINGLETON = value;
    }
    static jclinit_SINGLETON(): void {
        RemoteHighScoresProcessorFactory.jv_SINGLETON = new RemoteHighScoresProcessor().jinit_RemoteHighScoresProcessor_0();
    }

    jinit_RemoteHighScoresProcessorFactory_0(): RemoteHighScoresProcessorFactory {
        super.jinit_JObject_0();
        return this;
    }
    

    static getInstance(): RemoteHighScoresProcessorInterface | null {
        return RemoteHighScoresProcessorFactory.SINGLETON;
    }
}

