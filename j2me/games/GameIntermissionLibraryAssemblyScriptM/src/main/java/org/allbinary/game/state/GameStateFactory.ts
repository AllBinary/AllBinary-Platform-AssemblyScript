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
// package org.allbinary.game.state
// import org.allbinary.logic.NullUtil

@global export class GameStateFactory extends JObject {

    jclassName(): string {
        return "org.allbinary.game.state.GameStateFactory";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (GameStateFactory.jclinitDone) return;
        const jsaved = JThrowable.take(); GameStateFactory.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        GameStateFactory.jclinitDone = true;
        GameStateFactory.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: Object | null = null;
    static get instance(): Object | null {
        GameStateFactory.jclinit();
        return GameStateFactory.jv_instance;
    }
    static set instance(value: Object | null) {
        GameStateFactory.jclinit();
        GameStateFactory.jv_instance = value;
    }
    static jclinit_instance(): void {
        GameStateFactory.jv_instance = jnp<NullUtil | null>(NullUtil.getInstance()).NULL_OBJECT;
    }
    index: i32 = 0;
    NO_GAME_STATE: GameState | null = null;
    PLAYING_GAME_STATE: GameState | null = null;
    SHOW_END_RESULT_GAME_STATE: GameState | null = null;
    SHOW_HIGH_SCORE_GAME_STATE: GameState | null = null;

    jfields_GameStateFactory(): void {
    this.index = 0;
    this.NO_GAME_STATE = this.createGameState("NO_GAME_STATE");
    this.PLAYING_GAME_STATE = this.createGameState("PLAYING_GAME_STATE");
    this.SHOW_END_RESULT_GAME_STATE = this.createGameState("SHOW_END_RESULT_GAME_STATE");
    this.SHOW_HIGH_SCORE_GAME_STATE = this.createGameState("SHOW_HIGH_SCORE_GAME_STATE");
    }
    

    static getInstance(): GameStateFactory | null {
        if (JThrowable.pending !== null) return null;
        if (GameStateFactory.instance == changetype<Object | null>(jnp<NullUtil | null>(NullUtil.getInstance()).NULL_OBJECT)) { if (JThrowable.pending !== null) return null;
            { const jt = new GameStateFactory().jinit_GameStateFactory_0(); if (JThrowable.pending !== null) return null; GameStateFactory.instance = jt; }; if (JThrowable.pending !== null) return null;
        } if (JThrowable.pending !== null) return null;
        return changetype<GameStateFactory | null>(GameStateFactory.instance);
    }
    

    jinit_GameStateFactory_0(): GameStateFactory {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        this.jfields_GameStateFactory();
        return this;
    }
    

    createGameState(name: string | null): GameState | null {
        if (JThrowable.pending !== null) return null;
        return new GameState().jinit_GameState_2(name, this.index++);
    }
}

