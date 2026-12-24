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

@global export class RemoteHighScoresSubmissionProcessorFactory extends JObject {

    jclassName(): string {
        return "org.allbinary.game.score.remote.RemoteHighScoresSubmissionProcessorFactory";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (RemoteHighScoresSubmissionProcessorFactory.jclinitDone) return;
        const jsaved = JThrowable.take(); RemoteHighScoresSubmissionProcessorFactory.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        RemoteHighScoresSubmissionProcessorFactory.jclinitDone = true;
        RemoteHighScoresSubmissionProcessorFactory.jclinit_SINGLETON(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_SINGLETON: RemoteHighScoresSubmissionProcessorInterface | null = null;
    static get SINGLETON(): RemoteHighScoresSubmissionProcessorInterface | null {
        RemoteHighScoresSubmissionProcessorFactory.jclinit();
        return RemoteHighScoresSubmissionProcessorFactory.jv_SINGLETON;
    }
    static set SINGLETON(value: RemoteHighScoresSubmissionProcessorInterface | null) {
        RemoteHighScoresSubmissionProcessorFactory.jclinit();
        RemoteHighScoresSubmissionProcessorFactory.jv_SINGLETON = value;
    }
    static jclinit_SINGLETON(): void {
        RemoteHighScoresSubmissionProcessorFactory.jv_SINGLETON = new RemoteHighScoresSubmissionProcessor().jinit_RemoteHighScoresSubmissionProcessor_0();
    }

    jinit_RemoteHighScoresSubmissionProcessorFactory_0(): RemoteHighScoresSubmissionProcessorFactory {
        super.jinit_JObject_0();
        return this;
    }
    

    static getInstance(): RemoteHighScoresSubmissionProcessorInterface | null {
        return RemoteHighScoresSubmissionProcessorFactory.SINGLETON;
    }
}

