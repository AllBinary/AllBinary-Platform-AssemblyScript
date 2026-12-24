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
// package org.allbinary.game

@global export class BasicHighScoresGameInfoFactory extends JObject {

    jclassName(): string {
        return "org.allbinary.game.BasicHighScoresGameInfoFactory";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (BasicHighScoresGameInfoFactory.jclinitDone) return;
        const jsaved = JThrowable.take(); BasicHighScoresGameInfoFactory.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        BasicHighScoresGameInfoFactory.jclinitDone = true;
        BasicHighScoresGameInfoFactory.jclinit_SINGLETON(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_SINGLETON: BasicHighScoresGameInfoFactory | null = null;
    static get SINGLETON(): BasicHighScoresGameInfoFactory | null {
        BasicHighScoresGameInfoFactory.jclinit();
        return BasicHighScoresGameInfoFactory.jv_SINGLETON;
    }
    static set SINGLETON(value: BasicHighScoresGameInfoFactory | null) {
        BasicHighScoresGameInfoFactory.jclinit();
        BasicHighScoresGameInfoFactory.jv_SINGLETON = value;
    }
    static jclinit_SINGLETON(): void {
        BasicHighScoresGameInfoFactory.jv_SINGLETON = new BasicHighScoresGameInfoFactory().jinit_BasicHighScoresGameInfoFactory_0();
    }
    MULTI_PLAYER_SERVER: GameInfo | null = null;
    SINGLE_PLAYER_SERVER: GameInfo | null = null;

    jfields_BasicHighScoresGameInfoFactory(): void {
    this.MULTI_PLAYER_SERVER = new GameInfo().jinit_GameInfo_5(jnp<GameTypeFactory | null>(GameTypeFactory.getInstance()).MULTI_PLAYER, GameMode.SERVER, jnp<PlayerTypesFactory | null>(PlayerTypesFactory.getInstance()).PLAYER_TYPE_ONE, 0, 0);
    this.SINGLE_PLAYER_SERVER = new GameInfo().jinit_GameInfo_5(jnp<GameTypeFactory | null>(GameTypeFactory.getInstance()).SINGLE_PLAYER, GameMode.SERVER, jnp<PlayerTypesFactory | null>(PlayerTypesFactory.getInstance()).PLAYER_TYPE_ONE, 0, 0);
    }

    jinit_BasicHighScoresGameInfoFactory_0(): BasicHighScoresGameInfoFactory {
        super.jinit_JObject_0();
        this.jfields_BasicHighScoresGameInfoFactory();
        return this;
    }
    

    static getInstance(): BasicHighScoresGameInfoFactory | null {
        return BasicHighScoresGameInfoFactory.SINGLETON;
    }
}

