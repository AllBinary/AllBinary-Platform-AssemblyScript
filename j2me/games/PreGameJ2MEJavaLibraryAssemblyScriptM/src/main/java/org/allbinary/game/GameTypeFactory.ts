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
// import org.allbinary.logic.string.StringUtil

@global export class GameTypeFactory extends JObject {

    jclassName(): string {
        return "org.allbinary.game.GameTypeFactory";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (GameTypeFactory.jclinitDone) return;
        const jsaved = JThrowable.take(); GameTypeFactory.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        GameTypeFactory.jclinitDone = true;
        GameTypeFactory.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: GameTypeFactory | null = null;
    static get instance(): GameTypeFactory | null {
        GameTypeFactory.jclinit();
        return GameTypeFactory.jv_instance;
    }
    static set instance(value: GameTypeFactory | null) {
        GameTypeFactory.jclinit();
        GameTypeFactory.jv_instance = value;
    }
    static jclinit_instance(): void {
        GameTypeFactory.jv_instance = new GameTypeFactory().jinit_GameTypeFactory_0();
    }
    NULL_GAME_TYPE_ARRAY: StaticArray<GameType | null> | null = null;
    NONE: GameType | null = null;
    SINGLE_PLAYER: GameType | null = null;
    MULTI_PLAYER: GameType | null = null;
    BOT: GameType | null = null;

    jfields_GameTypeFactory(): void {
    this.NULL_GAME_TYPE_ARRAY = new StaticArray<GameType | null>(0);
    this.NONE = new GameType().jinit_GameType_1(jnp<StringUtil | null>(StringUtil.getInstance()).NULL_STRING);
    this.SINGLE_PLAYER = new GameType().jinit_GameType_1("Single Player");
    this.MULTI_PLAYER = new GameType().jinit_GameType_1("Multi Player");
    this.BOT = new GameType().jinit_GameType_1("Artificial Player");
    }

    jinit_GameTypeFactory_0(): GameTypeFactory {
        super.jinit_JObject_0();
        this.jfields_GameTypeFactory();
        return this;
    }
    

    static getInstance(): GameTypeFactory | null {
        return GameTypeFactory.instance;
    }
}

