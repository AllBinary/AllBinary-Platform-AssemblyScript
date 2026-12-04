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
    @lazy static jv_instance: Object | null = null;
    @lazy static js_instance: bool = false;
    static get instance(): Object | null {
        if (!RaceGameStateFactory.js_instance) {
            RaceGameStateFactory.js_instance = true;
            RaceGameStateFactory.jv_instance = NullUtil.getInstance()!.NULL_OBJECT;
        }
        return RaceGameStateFactory.jv_instance;
    }
    static set instance(value: Object | null) {
        RaceGameStateFactory.js_instance = true;
        RaceGameStateFactory.jv_instance = value;
    }
    START_GAME_STATE: GameState | null = null;
    YELLOW_LIGHT_GAME_STATE: GameState | null = null;
    RED_LIGHT_GAME_STATE: GameState | null = null;

    jfields_RaceGameStateFactory(): void {
    this.START_GAME_STATE = GameStateFactory.getInstance()!.createGameState("START_GAME_STATE");
    this.YELLOW_LIGHT_GAME_STATE = GameStateFactory.getInstance()!.createGameState("YELLOW_LIGHT_GAME_STATE");
    this.RED_LIGHT_GAME_STATE = GameStateFactory.getInstance()!.createGameState("RED_LIGHT_GAME_STATE");
    }

    jinit_RaceGameStateFactory_0(): RaceGameStateFactory {
        super.jinit_JObject_0();
        this.jfields_RaceGameStateFactory();
        return this;
    }
    

    static getInstance(): RaceGameStateFactory | null {
        if (RaceGameStateFactory.instance == changetype<Object | null>(NullUtil.getInstance()!.NULL_OBJECT)) {
            RaceGameStateFactory.instance = new RaceGameStateFactory().jinit_RaceGameStateFactory_0(); if (JThrowable.pending !== null) return null;
        } if (JThrowable.pending !== null) return null;
        return changetype<RaceGameStateFactory | null>(RaceGameStateFactory.instance);
    }
}

