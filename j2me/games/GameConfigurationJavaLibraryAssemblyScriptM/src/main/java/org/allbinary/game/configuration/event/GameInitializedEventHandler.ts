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
// package org.allbinary.game.configuration.event
// import org.allbinary.logic.util.event.AllBinaryEventObject
// import org.allbinary.logic.util.event.EventListenerInterface
// import org.allbinary.logic.util.event.handler.BasicEventHandler

@global export class GameInitializedEventHandler extends BasicEventHandler {

    jclassName(): string {
        return "org.allbinary.game.configuration.event.GameInitializedEventHandler";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (GameInitializedEventHandler.jclinitDone) return;
        const jsaved = JThrowable.take(); GameInitializedEventHandler.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        GameInitializedEventHandler.jclinitDone = true;
        GameInitializedEventHandler.jclinit_gameKeyEventHandler(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_gameKeyEventHandler: GameInitializedEventHandler | null = null;
    static get gameKeyEventHandler(): GameInitializedEventHandler | null {
        GameInitializedEventHandler.jclinit();
        return GameInitializedEventHandler.jv_gameKeyEventHandler;
    }
    static set gameKeyEventHandler(value: GameInitializedEventHandler | null) {
        GameInitializedEventHandler.jclinit();
        GameInitializedEventHandler.jv_gameKeyEventHandler = value;
    }
    static jclinit_gameKeyEventHandler(): void {
        GameInitializedEventHandler.jv_gameKeyEventHandler = new GameInitializedEventHandler().jinit_GameInitializedEventHandler_0();
    }
    

    jinit_GameInitializedEventHandler_0(): GameInitializedEventHandler {
        if (JThrowable.pending !== null) return this;
        super.jinit_BasicEventHandler_0();
        return this;
    }
    

    static getInstance(): GameInitializedEventHandler | null {
        return GameInitializedEventHandler.gameKeyEventHandler;
    }
    

    process(eventObject: AllBinaryEventObject | null, eventListenerInterface: EventListenerInterface | null): void {
        if (JThrowable.pending !== null) return;
        let gameInitializedListenerInterface: GameInitializedListenerInterface | null = (changetype<GameInitializedListenerInterface | null>(eventListenerInterface));
        gameInitializedListenerInterface!.onGameInitialized(changetype<GameInitializedEvent | null>(eventObject)); if (JThrowable.pending !== null) return;
    }
}

