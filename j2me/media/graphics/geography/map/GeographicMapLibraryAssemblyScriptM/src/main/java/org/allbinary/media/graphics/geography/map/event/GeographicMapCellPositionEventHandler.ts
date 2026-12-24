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
// package org.allbinary.media.graphics.geography.map.event
// import org.allbinary.util.BasicArrayList
// import org.allbinary.util.BasicArrayListD
// import org.allbinary.game.layer.geographic.map.MiniMapLayer
// import org.allbinary.logic.util.event.AllBinaryEventObject
// import org.allbinary.logic.util.event.EventListenerInterface
// import org.allbinary.logic.util.event.EventStrings
// import org.allbinary.logic.util.event.handler.BasicEventHandler

@global export class GeographicMapCellPositionEventHandler extends BasicEventHandler {

    jclassName(): string {
        return "org.allbinary.media.graphics.geography.map.event.GeographicMapCellPositionEventHandler";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (GeographicMapCellPositionEventHandler.jclinitDone) return;
        const jsaved = JThrowable.take(); GeographicMapCellPositionEventHandler.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        GeographicMapCellPositionEventHandler.jclinitDone = true;
        GeographicMapCellPositionEventHandler.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: GeographicMapCellPositionEventHandler | null = null;
    static get instance(): GeographicMapCellPositionEventHandler | null {
        GeographicMapCellPositionEventHandler.jclinit();
        return GeographicMapCellPositionEventHandler.jv_instance;
    }
    static set instance(value: GeographicMapCellPositionEventHandler | null) {
        GeographicMapCellPositionEventHandler.jclinit();
        GeographicMapCellPositionEventHandler.jv_instance = value;
    }
    static jclinit_instance(): void {
        GeographicMapCellPositionEventHandler.jv_instance = new GeographicMapCellPositionEventHandler().jinit_GeographicMapCellPositionEventHandler_0();
    }
    list: BasicArrayList | null = null;

    jfields_GeographicMapCellPositionEventHandler(): void {
    this.list = new BasicArrayListD().jinit_BasicArrayListD_0();
    }
    

    static getInstance(): GeographicMapCellPositionEventHandler | null {
        return GeographicMapCellPositionEventHandler.instance;
    }
    

    jinit_GeographicMapCellPositionEventHandler_0(): GeographicMapCellPositionEventHandler {
        if (JThrowable.pending !== null) return this;
        super.jinit_BasicEventHandler_0();
        this.jfields_GeographicMapCellPositionEventHandler();
        return this;
    }
    

    addListener(miniMapLayer: MiniMapLayer | null): void {
        if (JThrowable.pending !== null) return;
        if (!this.list!.contains(miniMapLayer)) { if (JThrowable.pending !== null) return;
            this.list!.add(miniMapLayer); if (JThrowable.pending !== null) return;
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
                let miniMapLayer: MiniMapLayer | null = changetype<MiniMapLayer | null>(jnn(this.list).get(index)); if (JThrowable.pending !== null) break;
                jnn(miniMapLayer).onGeographicMapCellPositionEvent(changetype<GeographicMapCellPositionEvent | null>(eventObject)); if (JThrowable.pending !== null) break;
            } while (false); if (JThrowable.pending != null && JThrowable.pending !== JThrowable.RETURN_SIGNAL) {
                let e: JException | null = changetype<JException | null>(JThrowable.take());
                this.logUtil!.put(this.commonStrings!.EXCEPTION, this, jnp<EventStrings | null>(EventStrings.getInstance()).FIRE_EVENT, e); if (JThrowable.pending !== null) return;
            } if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
        super.fireEvent(eventObject); if (JThrowable.pending !== null) return;
    }
    

    fireRemoveEvent(eventObject: AllBinaryEventObject | null): void {
        if (JThrowable.pending !== null) return;
        let list: BasicArrayList | null = this.eventListenerInterfaceList;
        for (let index: i32 = this.list!.size(); (--index >= 0) && JThrowable.pending === null; ) {
            do {
                let miniMapLayer: MiniMapLayer | null = changetype<MiniMapLayer | null>(jnn(this.list).get(index)); if (JThrowable.pending !== null) break;
                jnn(miniMapLayer).onRemoveGeographicMapCellPositionEvent(changetype<GeographicMapCellPositionEvent | null>(eventObject)); if (JThrowable.pending !== null) break;
            } while (false); if (JThrowable.pending != null && JThrowable.pending !== JThrowable.RETURN_SIGNAL) {
                let e: JException | null = changetype<JException | null>(JThrowable.take());
                this.logUtil!.put(this.commonStrings!.EXCEPTION, this, jnp<EventStrings | null>(EventStrings.getInstance()).FIRE_EVENT, e); if (JThrowable.pending !== null) return;
            } if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
        let eventListenerInterface: EventListenerInterface | null = null;
        let geographicMapCellPositionEventListenerInterface: GeographicMapCellPositionEventListenerInterface | null = null;
        let size: i32 = list!.size(); if (JThrowable.pending !== null) return;
        for (let index: i32 = 0; index < size; index++) {
            do {
                { const jt = changetype<EventListenerInterface | null>(jnn(list).get(index)); if (JThrowable.pending !== null) break; eventListenerInterface = jt; }; if (JThrowable.pending !== null) break;
                geographicMapCellPositionEventListenerInterface = (changetype<GeographicMapCellPositionEventListenerInterface | null>(eventListenerInterface));
                jnn(geographicMapCellPositionEventListenerInterface).onRemoveGeographicMapCellPositionEvent(changetype<GeographicMapCellPositionEvent | null>(eventObject)); if (JThrowable.pending !== null) break;
            } while (false); if (JThrowable.pending != null && JThrowable.pending !== JThrowable.RETURN_SIGNAL) {
                let e: JException | null = changetype<JException | null>(JThrowable.take());
                this.logUtil!.put(this.commonStrings!.EXCEPTION, this, jnp<EventStrings | null>(EventStrings.getInstance()).FIRE_EVENT, e); if (JThrowable.pending !== null) return;
            } if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
    

    process(eventObject: AllBinaryEventObject | null, eventListenerInterface: EventListenerInterface | null): void {
        if (JThrowable.pending !== null) return;
        let geographicMapCellPositionEventListenerInterface: GeographicMapCellPositionEventListenerInterface | null = (changetype<GeographicMapCellPositionEventListenerInterface | null>(eventListenerInterface));
        geographicMapCellPositionEventListenerInterface!.onGeographicMapCellPositionEvent(changetype<GeographicMapCellPositionEvent | null>(eventObject)); if (JThrowable.pending !== null) return;
    }
}

