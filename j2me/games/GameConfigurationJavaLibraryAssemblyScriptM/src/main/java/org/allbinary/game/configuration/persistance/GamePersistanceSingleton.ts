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
// package org.allbinary.game.configuration.persistance

@global export class GamePersistanceSingleton extends KeyValuePersistance {

    jclassName(): string {
        return "org.allbinary.game.configuration.persistance.GamePersistanceSingleton";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (GamePersistanceSingleton.jclinitDone) return;
        const jsaved = JThrowable.take(); GamePersistanceSingleton.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        GamePersistanceSingleton.jclinitDone = true;
        GamePersistanceSingleton.jclinit_GAME_PERSISTANCE(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_GAME_PERSISTANCE: GamePersistanceSingleton | null = null;
    static get GAME_PERSISTANCE(): GamePersistanceSingleton | null {
        GamePersistanceSingleton.jclinit();
        return GamePersistanceSingleton.jv_GAME_PERSISTANCE;
    }
    static set GAME_PERSISTANCE(value: GamePersistanceSingleton | null) {
        GamePersistanceSingleton.jclinit();
        GamePersistanceSingleton.jv_GAME_PERSISTANCE = value;
    }
    static jclinit_GAME_PERSISTANCE(): void {
        GamePersistanceSingleton.jv_GAME_PERSISTANCE = new GamePersistanceSingleton().jinit_GamePersistanceSingleton_0();
    }
    

    static getInstance(): GamePersistanceSingleton | null {
        return GamePersistanceSingleton.GAME_PERSISTANCE;
    }
    

    jinit_GamePersistanceSingleton_0(): GamePersistanceSingleton {
        if (JThrowable.pending !== null) return this;
        super.jinit_KeyValuePersistance_1(jnp<GamePersistanceStrings | null>(GamePersistanceStrings.getInstance()).SAVED_GAME_RECORD_ID); if (JThrowable.pending !== null) return this;
        return this;
    }
}

