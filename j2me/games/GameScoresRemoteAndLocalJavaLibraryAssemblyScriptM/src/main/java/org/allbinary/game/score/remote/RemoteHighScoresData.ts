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

@global export class RemoteHighScoresData extends JObject {

    jclassName(): string {
        return "org.allbinary.game.score.remote.RemoteHighScoresData";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (RemoteHighScoresData.jclinitDone) return;
        const jsaved = JThrowable.take(); RemoteHighScoresData.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        RemoteHighScoresData.jclinitDone = true;
        RemoteHighScoresData.jclinit_SINGLETON(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_SINGLETON: RemoteHighScoresData | null = null;
    static get SINGLETON(): RemoteHighScoresData | null {
        RemoteHighScoresData.jclinit();
        return RemoteHighScoresData.jv_SINGLETON;
    }
    static set SINGLETON(value: RemoteHighScoresData | null) {
        RemoteHighScoresData.jclinit();
        RemoteHighScoresData.jv_SINGLETON = value;
    }
    static jclinit_SINGLETON(): void {
        RemoteHighScoresData.jv_SINGLETON = new RemoteHighScoresData().jinit_RemoteHighScoresData_0();
    }
    HIGH_SCORES: string | null = null;
    CUSTOMER_USER_NAME: string | null = null;
    DISPLAY_NAME: string | null = null;
    SCORE: string | null = null;
    GAME_INFO: string | null = null;
    GAME_CONFIGURATION: string | null = null;

    jfields_RemoteHighScoresData(): void {
    this.HIGH_SCORES = "HIGH_SCORES";
    this.CUSTOMER_USER_NAME = "CUSTOMER_USER_NAME";
    this.DISPLAY_NAME = "DISPLAY_NAME";
    this.SCORE = "SCORE";
    this.GAME_INFO = "GAME_INFO";
    this.GAME_CONFIGURATION = "GAME_CONFIGURATION";
    }

    jinit_RemoteHighScoresData_0(): RemoteHighScoresData {
        super.jinit_JObject_0();
        this.jfields_RemoteHighScoresData();
        return this;
    }
    

    static getInstance(): RemoteHighScoresData | null {
        return RemoteHighScoresData.SINGLETON;
    }
}

