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
// package org.allbinary.game.multiplayer.layer
// import org.allbinary.logic.string.StringUtil

@global export class MultiplayerBehavior extends JObject {

    jclassName(): string {
        return "org.allbinary.game.multiplayer.layer.MultiplayerBehavior";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (MultiplayerBehavior.jclinitDone) return;
        const jsaved = JThrowable.take(); MultiplayerBehavior.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        MultiplayerBehavior.jclinitDone = true;
        MultiplayerBehavior.jclinit_NULL_MULTIPLAYER_BEHAVIOR(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_NULL_MULTIPLAYER_BEHAVIOR: MultiplayerBehavior | null = null;
    static get NULL_MULTIPLAYER_BEHAVIOR(): MultiplayerBehavior | null {
        MultiplayerBehavior.jclinit();
        return MultiplayerBehavior.jv_NULL_MULTIPLAYER_BEHAVIOR;
    }
    static set NULL_MULTIPLAYER_BEHAVIOR(value: MultiplayerBehavior | null) {
        MultiplayerBehavior.jclinit();
        MultiplayerBehavior.jv_NULL_MULTIPLAYER_BEHAVIOR = value;
    }
    static jclinit_NULL_MULTIPLAYER_BEHAVIOR(): void {
        MultiplayerBehavior.jv_NULL_MULTIPLAYER_BEHAVIOR = new MultiplayerBehavior().jinit_MultiplayerBehavior_1(jnp<StringUtil | null>(StringUtil.getInstance()).EMPTY_STRING);
    }
    

    jinit_MultiplayerBehavior_1(username: string | null): MultiplayerBehavior {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        return this;
    }
    

    startTick(): void {
    }
    

    endTick(): void {
    }
    

    getApproximateElapsed(): i64 {
        return (<i64>0);
    }
}

