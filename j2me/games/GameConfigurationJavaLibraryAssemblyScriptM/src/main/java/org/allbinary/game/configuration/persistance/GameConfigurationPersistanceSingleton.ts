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

@global export class GameConfigurationPersistanceSingleton extends KeyValuePersistance {

    jclassName(): string {
        return "org.allbinary.game.configuration.persistance.GameConfigurationPersistanceSingleton";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (GameConfigurationPersistanceSingleton.jclinitDone) return;
        const jsaved = JThrowable.take(); GameConfigurationPersistanceSingleton.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        GameConfigurationPersistanceSingleton.jclinitDone = true;
        GameConfigurationPersistanceSingleton.jclinit_GAME_PERSISTANCE(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_GAME_PERSISTANCE: GameConfigurationPersistanceSingleton | null = null;
    static get GAME_PERSISTANCE(): GameConfigurationPersistanceSingleton | null {
        GameConfigurationPersistanceSingleton.jclinit();
        return GameConfigurationPersistanceSingleton.jv_GAME_PERSISTANCE;
    }
    static set GAME_PERSISTANCE(value: GameConfigurationPersistanceSingleton | null) {
        GameConfigurationPersistanceSingleton.jclinit();
        GameConfigurationPersistanceSingleton.jv_GAME_PERSISTANCE = value;
    }
    static jclinit_GAME_PERSISTANCE(): void {
        GameConfigurationPersistanceSingleton.jv_GAME_PERSISTANCE = new GameConfigurationPersistanceSingleton().jinit_GameConfigurationPersistanceSingleton_0();
    }
    

    static getInstance(): GameConfigurationPersistanceSingleton | null {
        return GameConfigurationPersistanceSingleton.GAME_PERSISTANCE;
    }
    

    jinit_GameConfigurationPersistanceSingleton_0(): GameConfigurationPersistanceSingleton {
        if (JThrowable.pending !== null) return this;
        super.jinit_KeyValuePersistance_1(jnp<GamePersistanceStrings | null>(GamePersistanceStrings.getInstance()).SAVED_GAME_CONFIGURATION_RECORD_ID); if (JThrowable.pending !== null) return this;
        return this;
    }
}

