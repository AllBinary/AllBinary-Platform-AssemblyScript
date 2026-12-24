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

@global export class GameFeatureEventHandler extends BasicEventHandler {

    jclassName(): string {
        return "org.allbinary.game.configuration.event.GameFeatureEventHandler";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (GameFeatureEventHandler.jclinitDone) return;
        const jsaved = JThrowable.take(); GameFeatureEventHandler.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        GameFeatureEventHandler.jclinitDone = true;
        GameFeatureEventHandler.jclinit_gameKeyEventHandler(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_gameKeyEventHandler: GameFeatureEventHandler | null = null;
    static get gameKeyEventHandler(): GameFeatureEventHandler | null {
        GameFeatureEventHandler.jclinit();
        return GameFeatureEventHandler.jv_gameKeyEventHandler;
    }
    static set gameKeyEventHandler(value: GameFeatureEventHandler | null) {
        GameFeatureEventHandler.jclinit();
        GameFeatureEventHandler.jv_gameKeyEventHandler = value;
    }
    static jclinit_gameKeyEventHandler(): void {
        GameFeatureEventHandler.jv_gameKeyEventHandler = new GameFeatureEventHandler().jinit_GameFeatureEventHandler_0();
    }
    

    jinit_GameFeatureEventHandler_0(): GameFeatureEventHandler {
        if (JThrowable.pending !== null) return this;
        super.jinit_BasicEventHandler_0();
        return this;
    }
    

    static getInstance(): GameFeatureEventHandler | null {
        return GameFeatureEventHandler.gameKeyEventHandler;
    }
    

    process(eventObject: AllBinaryEventObject | null, eventListenerInterface: EventListenerInterface | null): void {
        if (JThrowable.pending !== null) return;
        let gameFeatureListenerInterface: GameFeatureListenerInterface | null = (changetype<GameFeatureListenerInterface | null>(eventListenerInterface));
        gameFeatureListenerInterface!.onGameFeatureChange(changetype<GameFeatureEvent | null>(eventObject)); if (JThrowable.pending !== null) return;
    }
}

