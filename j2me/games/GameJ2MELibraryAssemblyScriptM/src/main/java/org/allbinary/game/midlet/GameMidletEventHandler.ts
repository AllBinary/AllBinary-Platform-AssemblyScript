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
// package org.allbinary.game.midlet
// import org.allbinary.logic.util.event.AllBinaryEventObject
// import org.allbinary.logic.util.event.EventListenerInterface
// import org.allbinary.logic.util.event.handler.BasicEventHandler

@global export class GameMidletEventHandler extends BasicEventHandler {

    jclassName(): string {
        return "org.allbinary.game.midlet.GameMidletEventHandler";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (GameMidletEventHandler.jclinitDone) return;
        const jsaved = JThrowable.take(); GameMidletEventHandler.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        GameMidletEventHandler.jclinitDone = true;
        GameMidletEventHandler.jclinit_gameKeyEventHandler(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_gameKeyEventHandler: GameMidletEventHandler | null = null;
    static get gameKeyEventHandler(): GameMidletEventHandler | null {
        GameMidletEventHandler.jclinit();
        return GameMidletEventHandler.jv_gameKeyEventHandler;
    }
    static set gameKeyEventHandler(value: GameMidletEventHandler | null) {
        GameMidletEventHandler.jclinit();
        GameMidletEventHandler.jv_gameKeyEventHandler = value;
    }
    static jclinit_gameKeyEventHandler(): void {
        GameMidletEventHandler.jv_gameKeyEventHandler = new GameMidletEventHandler().jinit_GameMidletEventHandler_0();
    }
    

    jinit_GameMidletEventHandler_0(): GameMidletEventHandler {
        if (JThrowable.pending !== null) return this;
        super.jinit_BasicEventHandler_0();
        return this;
    }
    

    static getInstance(): GameMidletEventHandler | null {
        return GameMidletEventHandler.gameKeyEventHandler;
    }
    

    process(eventObject: AllBinaryEventObject | null, eventListenerInterface: EventListenerInterface | null): void {
        if (JThrowable.pending !== null) return;
        let gameMidletEventListener: GameMidletEventListener | null = changetype<GameMidletEventListener | null>(eventListenerInterface);
        gameMidletEventListener!.onGameEnd(eventObject); if (JThrowable.pending !== null) return;
    }
}

