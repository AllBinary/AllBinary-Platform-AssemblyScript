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
// package org.allbinary.game.input
// import org.allbinary.logic.string.StringMaker
// import org.allbinary.logic.string.StringUtil

@global export class GameKey extends Input {

    jclassName(): string {
        return "org.allbinary.game.input.GameKey";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (GameKey.jclinitDone) return;
        const jsaved = JThrowable.take(); GameKey.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        GameKey.jclinitDone = true;
        GameKey.jclinit_NULL_GAME_KEY(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_NULL_GAME_KEY: GameKey | null = null;
    static get NULL_GAME_KEY(): GameKey | null {
        GameKey.jclinit();
        return GameKey.jv_NULL_GAME_KEY;
    }
    static set NULL_GAME_KEY(value: GameKey | null) {
        GameKey.jclinit();
        GameKey.jv_NULL_GAME_KEY = value;
    }
    static jclinit_NULL_GAME_KEY(): void {
        GameKey.jv_NULL_GAME_KEY = new GameKey().jinit_GameKey_2(-1, jnp<StringUtil | null>(StringUtil.getInstance()).NULL_STRING);
    }
    

    jinit_GameKey_2(key: i32, name: string | null): GameKey {
        if (JThrowable.pending !== null) return this;
        super.jinit_Input_2(key, name);
        return this;
    }
    

    toString(): string | null {
        if (JThrowable.pending !== null) return null;
        return JObject.jtoString(jnp(new StringMaker().jinit_StringMaker_0()!.append("GameKey ")).append(super.toString()));
    }
}

