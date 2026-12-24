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
// package org.allbinary.game.input
// import org.allbinary.layer.AllBinaryLayerManager
// import org.allbinary.logic.string.StringUtil

@global export class NullPlayerGameInputComposite extends JObject implements PlayerGameInputCompositeInterface {

    jclassName(): string {
        return "org.allbinary.game.input.NullPlayerGameInputComposite";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (NullPlayerGameInputComposite.jclinitDone) return;
        const jsaved = JThrowable.take(); NullPlayerGameInputComposite.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        NullPlayerGameInputComposite.jclinitDone = true;
        NullPlayerGameInputComposite.jclinit_NULL_PLAYER_GAME_INPUT_COMPOSITE(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_NULL_PLAYER_GAME_INPUT_COMPOSITE: NullPlayerGameInputComposite | null = null;
    static get NULL_PLAYER_GAME_INPUT_COMPOSITE(): NullPlayerGameInputComposite | null {
        NullPlayerGameInputComposite.jclinit();
        return NullPlayerGameInputComposite.jv_NULL_PLAYER_GAME_INPUT_COMPOSITE;
    }
    static set NULL_PLAYER_GAME_INPUT_COMPOSITE(value: NullPlayerGameInputComposite | null) {
        NullPlayerGameInputComposite.jclinit();
        NullPlayerGameInputComposite.jv_NULL_PLAYER_GAME_INPUT_COMPOSITE = value;
    }
    static jclinit_NULL_PLAYER_GAME_INPUT_COMPOSITE(): void {
        NullPlayerGameInputComposite.jv_NULL_PLAYER_GAME_INPUT_COMPOSITE = new NullPlayerGameInputComposite().jinit_NullPlayerGameInputComposite_0();
    }

    jinit_NullPlayerGameInputComposite_0(): NullPlayerGameInputComposite {
        super.jinit_JObject_0();
        return this;
    }
    

    getName(): string | null {
        if (JThrowable.pending !== null) return null;
        return jnp<StringUtil | null>(StringUtil.getInstance()).EMPTY_STRING;
    }
    

    processInput(layerManager: AllBinaryLayerManager | null): void {
    }
    

    initInputProcessors(): void {
    }
    

    getPlayerGameInput(): PlayerGameInput | null {
        if (JThrowable.pending !== null) return null;
        return NoPlayerGameInput.getInstance();
    }
}

