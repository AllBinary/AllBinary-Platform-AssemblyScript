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
// package org.allbinary.game.input.event
// import org.allbinary.game.input.PlayerGameInput
// import org.allbinary.logic.communication.log.LogUtil
// import org.allbinary.logic.util.event.AllBinaryEventObject
// import org.allbinary.logic.util.event.EventListenerInterface
// import org.allbinary.logic.util.event.EventStrings
// import org.allbinary.logic.util.event.handler.BasicEventHandler
// import org.allbinary.util.BasicArrayList
// import org.allbinary.util.BasicArrayListD

@global export class PressGameKeyEventHandler extends BasicEventHandler {

    jclassName(): string {
        return "org.allbinary.game.input.event.PressGameKeyEventHandler";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (PressGameKeyEventHandler.jclinitDone) return;
        const jsaved = JThrowable.take(); PressGameKeyEventHandler.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        PressGameKeyEventHandler.jclinitDone = true;
        PressGameKeyEventHandler.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: PressGameKeyEventHandler | null = null;
    static get instance(): PressGameKeyEventHandler | null {
        PressGameKeyEventHandler.jclinit();
        return PressGameKeyEventHandler.jv_instance;
    }
    static set instance(value: PressGameKeyEventHandler | null) {
        PressGameKeyEventHandler.jclinit();
        PressGameKeyEventHandler.jv_instance = value;
    }
    static jclinit_instance(): void {
        PressGameKeyEventHandler.jv_instance = new PressGameKeyEventHandler().jinit_PressGameKeyEventHandler_0();
    }
    list: BasicArrayList | null = null;

    jfields_PressGameKeyEventHandler(): void {
    this.list = new BasicArrayListD().jinit_BasicArrayListD_0();
    }
    

    static getInstance(): PressGameKeyEventHandler | null {
        return PressGameKeyEventHandler.instance;
    }
    

    jinit_PressGameKeyEventHandler_0(): PressGameKeyEventHandler {
        if (JThrowable.pending !== null) return this;
        super.jinit_BasicEventHandler_0();
        this.jfields_PressGameKeyEventHandler();
        return this;
    }
    

    addListener(playerGameInput: PlayerGameInput | null): void {
        if (JThrowable.pending !== null) return;
        if (!this.list!.contains(playerGameInput)) { if (JThrowable.pending !== null) return;
            this.list!.add(playerGameInput); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
    

    removeAllListeners(): void {
        if (JThrowable.pending !== null) return;
        this.list!.clear(); if (JThrowable.pending !== null) return;
        super.removeAllListeners(); if (JThrowable.pending !== null) return;
    }
    

    removeListener(eventListenerInterface: EventListenerInterface | null): void {
        if (JThrowable.pending !== null) return;
        this.list!.remove(eventListenerInterface); if (JThrowable.pending !== null) return;
        super.removeListener(eventListenerInterface); if (JThrowable.pending !== null) return;
    }
    

    fireEvent(eventObject: AllBinaryEventObject | null): void {
        if (JThrowable.pending !== null) return;
        for (let index: i32 = this.list!.size(); (--index >= 0) && JThrowable.pending === null; ) {
            do {
                let playerGameInput: PlayerGameInput | null = changetype<PlayerGameInput | null>(JArrays.getn(jnn(this.list).objectArray, index)); if (JThrowable.pending !== null) break;
                jnn(playerGameInput).onPressGameKeyEvent(changetype<GameKeyEvent | null>(eventObject)); if (JThrowable.pending !== null) break;
            } while (false); if (JThrowable.pending != null && JThrowable.pending !== JThrowable.RETURN_SIGNAL) {
                let e: JException | null = changetype<JException | null>(JThrowable.take());
                this.logUtil!.put(this.commonStrings!.EXCEPTION, this, jnp<EventStrings | null>(EventStrings.getInstance()).FIRE_EVENT, e); if (JThrowable.pending !== null) return;
            } if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
        super.fireEvent(eventObject); if (JThrowable.pending !== null) return;
    }
    

    process(eventObject: AllBinaryEventObject | null, eventListenerInterface: EventListenerInterface | null): void {
        if (JThrowable.pending !== null) return;
        let pressGameKeyEventListenerInterface: PressGameKeyEventListenerInterface | null = (changetype<PressGameKeyEventListenerInterface | null>(eventListenerInterface));
        pressGameKeyEventListenerInterface!.onPressGameKeyEvent(changetype<GameKeyEvent | null>(eventObject)); if (JThrowable.pending !== null) return;
    }
}

