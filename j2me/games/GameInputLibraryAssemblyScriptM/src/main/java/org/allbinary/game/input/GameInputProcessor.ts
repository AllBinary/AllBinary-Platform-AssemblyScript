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
// import org.allbinary.game.input.event.GameKeyEvent
// import org.allbinary.layer.AllBinaryLayerManager

@global export class GameInputProcessor extends JObject {

    jclassName(): string {
        return "org.allbinary.game.input.GameInputProcessor";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (GameInputProcessor.jclinitDone) return;
        const jsaved = JThrowable.take(); GameInputProcessor.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        GameInputProcessor.jclinitDone = true;
        GameInputProcessor.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: GameInputProcessor | null = null;
    static get instance(): GameInputProcessor | null {
        GameInputProcessor.jclinit();
        return GameInputProcessor.jv_instance;
    }
    static set instance(value: GameInputProcessor | null) {
        GameInputProcessor.jclinit();
        GameInputProcessor.jv_instance = value;
    }
    static jclinit_instance(): void {
        GameInputProcessor.jv_instance = new GameInputProcessor().jinit_GameInputProcessor_0();
    }
    

    static getInstance(): GameInputProcessor | null {
        return GameInputProcessor.instance;
    }
    

    jinit_GameInputProcessor_0(): GameInputProcessor {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        return this;
    }
    

    processEvent(allbinaryLayerManager: AllBinaryLayerManager | null, gameKeyEvent: GameKeyEvent | null): void {
    }
    

    processReleasedEvent(allbinaryLayerManager: AllBinaryLayerManager | null, gameKeyEvent: GameKeyEvent | null): void {
    }
    

    processAnalog(allbinaryLayerManager: AllBinaryLayerManager | null, gameKeyEvent: GameKeyEvent | null, analogValue: i32): void {
    }
    

    process(allbinaryLayerManager: AllBinaryLayerManager | null, keyAsInteger: JInteger | null): void {
    }
    

    processReleased(allbinaryLayerManager: AllBinaryLayerManager | null, keyAsInteger: JInteger | null): void {
    }
}

