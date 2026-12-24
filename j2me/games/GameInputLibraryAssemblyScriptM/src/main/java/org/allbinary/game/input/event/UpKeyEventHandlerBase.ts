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
// import org.allbinary.logic.string.StringMaker
// import org.allbinary.logic.util.event.EventListenerInterface
// import org.allbinary.logic.util.event.EventStrings
// import org.allbinary.logic.util.event.handler.BasicEventHandler
// import org.allbinary.util.BasicArrayList
// import org.allbinary.util.BasicArrayListD

@global export class UpKeyEventHandlerBase extends BasicEventHandler {

    jclassName(): string {
        return "org.allbinary.game.input.event.UpKeyEventHandlerBase";
    }
    @lazy static readonly TOTAL_LISTENERS: string | null = " Total PlayerGameInput Listeners: ";
    @lazy static readonly LISTENER_LABEL: string | null = " PlayerGameInput Listener: ";
    list: BasicArrayList | null = null;

    jfields_UpKeyEventHandlerBase(): void {
    this.list = new BasicArrayListD().jinit_BasicArrayListD_0();
    }
    

    jinit_UpKeyEventHandlerBase_0(): UpKeyEventHandlerBase {
        if (JThrowable.pending !== null) return this;
        super.jinit_BasicEventHandler_0();
        this.jfields_UpKeyEventHandlerBase();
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
    

    removeListenerSingleThreaded(eventListenerInterface: EventListenerInterface | null): void {
        if (JThrowable.pending !== null) return;
        this.list!.remove(eventListenerInterface); if (JThrowable.pending !== null) return;
        super.removeListenerSingleThreaded(eventListenerInterface); if (JThrowable.pending !== null) return;
    }
    

    removeListener(eventListenerInterface: EventListenerInterface | null): void {
        if (JThrowable.pending !== null) return;
        this.list!.remove(eventListenerInterface); if (JThrowable.pending !== null) return;
        super.removeListener(eventListenerInterface); if (JThrowable.pending !== null) return;
    }
    

    fireEventForInteger(eventObject: JInteger | null): void {
        if (JThrowable.pending !== null) return;
        for (let index: i32 = this.list!.size(); (--index >= 0) && JThrowable.pending === null; ) {
            do {
                let playerGameInput: PlayerGameInput | null = changetype<PlayerGameInput | null>(JArrays.getn(jnn(this.list).objectArray, index)); if (JThrowable.pending !== null) break;
                jnn(playerGameInput).onUpKeyEvent(eventObject); if (JThrowable.pending !== null) break;
            } while (false); if (JThrowable.pending != null && JThrowable.pending !== JThrowable.RETURN_SIGNAL) {
                let e: JException | null = changetype<JException | null>(JThrowable.take());
                this.logUtil!.put(this.commonStrings!.EXCEPTION, this, jnp<EventStrings | null>(EventStrings.getInstance()).FIRE_EVENT, e); if (JThrowable.pending !== null) return;
            } if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
        let index: i32 = 0;
        let eventListenerInterface: EventListenerInterface | null = null;
        while ((index < this.eventListenerInterfaceList!.size()) && JThrowable.pending === null) {
            do {
                { const jt = changetype<EventListenerInterface | null>(jnn(this.eventListenerInterfaceList).get(index)); if (JThrowable.pending !== null) break; eventListenerInterface = jt; }; if (JThrowable.pending !== null) break;
                this.processForInteger(eventObject, eventListenerInterface); if (JThrowable.pending !== null) break;
            } while (false); if (JThrowable.pending != null && JThrowable.pending !== JThrowable.RETURN_SIGNAL) {
                let e: JException | null = changetype<JException | null>(JThrowable.take());
                this.logUtil!.put(this.commonStrings!.EXCEPTION, this, jnp<EventStrings | null>(EventStrings.getInstance()).FIRE_EVENT, e); if (JThrowable.pending !== null) return;
            } if (JThrowable.pending !== null) return;
            index++;
        } if (JThrowable.pending !== null) return;
    }
    

    processForInteger(eventObject: JInteger | null, eventListenerInterface: EventListenerInterface | null): void {
        if (JThrowable.pending !== null) return;
        let upKeyEventListenerInterface: UpKeyEventListenerInterface | null = changetype<UpKeyEventListenerInterface | null>(eventListenerInterface);
        upKeyEventListenerInterface!.onUpKeyEvent(eventObject); if (JThrowable.pending !== null) return;
    }
    

    toString(): string | null {
        if (JThrowable.pending !== null) return null;
        let stringBuffer: StringMaker | null = new StringMaker().jinit_StringMaker_0(); if (JThrowable.pending !== null) return null;
        stringBuffer!.append(super.toString()); if (JThrowable.pending !== null) return null;
        stringBuffer!.append(UpKeyEventHandlerBase.TOTAL_LISTENERS); if (JThrowable.pending !== null) return null;
        stringBuffer!.appendint(this.list!.size()); if (JThrowable.pending !== null) return null;
        for (let index: i32 = 0; (index < this.list!.size()) && JThrowable.pending === null; index++) {
            do {
                let eventListenerInterface: EventListenerInterface | null = changetype<EventListenerInterface | null>(jnn(this.list).get(index)); if (JThrowable.pending !== null) break;
                jnn(stringBuffer).append(UpKeyEventHandlerBase.LISTENER_LABEL); if (JThrowable.pending !== null) break;
                { const jarg1 = JObject.jtoString(eventListenerInterface); if (JThrowable.pending !== null) break; jnn(stringBuffer).append(jarg1); } if (JThrowable.pending !== null) break;
            } while (false); if (JThrowable.pending != null && JThrowable.pending !== JThrowable.RETURN_SIGNAL) {
                let e: JException | null = changetype<JException | null>(JThrowable.take());
                this.logUtil!.put(this.commonStrings!.EXCEPTION, this, this.commonStrings!.TOSTRING, e); if (JThrowable.pending !== null) return null;
            } if (JThrowable.pending !== null) return null;
        } if (JThrowable.pending !== null) return null;
        return JObject.jtoString(stringBuffer);
    }
}

