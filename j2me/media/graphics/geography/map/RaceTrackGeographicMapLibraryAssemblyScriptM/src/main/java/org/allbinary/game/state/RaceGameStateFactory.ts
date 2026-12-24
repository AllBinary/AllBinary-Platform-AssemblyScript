/*
 * 
 * AllBinary Open License Version 1 
 * Copyright (c) 2025 AllBinary 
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

@global export class RaceGameStateFactory extends JObject {

    jclassName(): string {
        return "org.allbinary.game.state.RaceGameStateFactory";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (RaceGameStateFactory.jclinitDone) return;
        const jsaved = JThrowable.take(); RaceGameStateFactory.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        RaceGameStateFactory.jclinitDone = true;
        RaceGameStateFactory.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: Object | null = null;
    static get instance(): Object | null {
        RaceGameStateFactory.jclinit();
        return RaceGameStateFactory.jv_instance;
    }
    static set instance(value: Object | null) {
        RaceGameStateFactory.jclinit();
        RaceGameStateFactory.jv_instance = value;
    }
    static jclinit_instance(): void {
        RaceGameStateFactory.jv_instance = jnp<NullUtil | null>(NullUtil.getInstance()).NULL_OBJECT;
    }
    START_GAME_STATE: GameState | null = null;
    YELLOW_LIGHT_GAME_STATE: GameState | null = null;
    RED_LIGHT_GAME_STATE: GameState | null = null;

    jfields_RaceGameStateFactory(): void {
    this.START_GAME_STATE = jnp<GameStateFactory | null>(GameStateFactory.getInstance()).createGameState("START_GAME_STATE");
    this.YELLOW_LIGHT_GAME_STATE = jnp<GameStateFactory | null>(GameStateFactory.getInstance()).createGameState("YELLOW_LIGHT_GAME_STATE");
    this.RED_LIGHT_GAME_STATE = jnp<GameStateFactory | null>(GameStateFactory.getInstance()).createGameState("RED_LIGHT_GAME_STATE");
    }

    jinit_RaceGameStateFactory_0(): RaceGameStateFactory {
        super.jinit_JObject_0();
        this.jfields_RaceGameStateFactory();
        return this;
    }
    

    static getInstance(): RaceGameStateFactory | null {
        if (JThrowable.pending !== null) return null;
        if (RaceGameStateFactory.instance == changetype<Object | null>(jnp<NullUtil | null>(NullUtil.getInstance()).NULL_OBJECT)) { if (JThrowable.pending !== null) return null;
            { const jt = new RaceGameStateFactory().jinit_RaceGameStateFactory_0(); if (JThrowable.pending !== null) return null; RaceGameStateFactory.instance = jt; }; if (JThrowable.pending !== null) return null;
        } if (JThrowable.pending !== null) return null;
        return changetype<RaceGameStateFactory | null>(RaceGameStateFactory.instance);
    }
}

