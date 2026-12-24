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

@global export class GameMode extends JObject {

    jclassName(): string {
        return "org.allbinary.game.GameMode";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (GameMode.jclinitDone) return;
        const jsaved = JThrowable.take(); GameMode.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        GameMode.jclinitDone = true;
        GameMode.jclinit_NONE(); if (JThrowable.pending !== null) return;
        GameMode.jclinit_SERVER(); if (JThrowable.pending !== null) return;
        GameMode.jclinit_CLIENT(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_NONE: GameMode | null = null;
    static get NONE(): GameMode | null {
        GameMode.jclinit();
        return GameMode.jv_NONE;
    }
    static set NONE(value: GameMode | null) {
        GameMode.jclinit();
        GameMode.jv_NONE = value;
    }
    static jclinit_NONE(): void {
        GameMode.jv_NONE = new GameMode().jinit_GameMode_1(jnp<StringUtil | null>(StringUtil.getInstance()).NULL_STRING);
    }
    @lazy static jv_SERVER: GameMode | null = null;
    static get SERVER(): GameMode | null {
        GameMode.jclinit();
        return GameMode.jv_SERVER;
    }
    static set SERVER(value: GameMode | null) {
        GameMode.jclinit();
        GameMode.jv_SERVER = value;
    }
    static jclinit_SERVER(): void {
        GameMode.jv_SERVER = new GameMode().jinit_GameMode_1("Server");
    }
    @lazy static jv_CLIENT: GameMode | null = null;
    static get CLIENT(): GameMode | null {
        GameMode.jclinit();
        return GameMode.jv_CLIENT;
    }
    static set CLIENT(value: GameMode | null) {
        GameMode.jclinit();
        GameMode.jv_CLIENT = value;
    }
    static jclinit_CLIENT(): void {
        GameMode.jv_CLIENT = new GameMode().jinit_GameMode_1("Client");
    }
    name: string | null = null;

    jfields_GameMode(): void {
    this.name = jnp<StringUtil | null>(StringUtil.getInstance()).EMPTY_STRING;
    }
    

    jinit_GameMode_1(name: string | null): GameMode {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        this.jfields_GameMode();
        this.setName(name); if (JThrowable.pending !== null) return this;
        return this;
    }
    

    setName(name: string | null): void {
        if (JThrowable.pending !== null) return;
        this.name = name;
    }
    

    getName(): string | null {
        return this.name;
    }
    

    toString(): string | null {
        if (JThrowable.pending !== null) return null;
        return this.getName();
    }
}

