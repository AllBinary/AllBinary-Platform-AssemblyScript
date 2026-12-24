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
// package org.allbinary.layer.event
// import org.allbinary.logic.util.event.AllBinaryEventObject
// import org.allbinary.logic.util.event.EventListenerInterface
// import org.allbinary.logic.util.event.EventStrings
// import org.allbinary.logic.util.event.handler.BasicEventHandler
// import org.allbinary.util.BasicArrayList
// import org.allbinary.util.BasicArrayListD

@global export class LayerManagerEventHandler extends BasicEventHandler {

    jclassName(): string {
        return "org.allbinary.layer.event.LayerManagerEventHandler";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (LayerManagerEventHandler.jclinitDone) return;
        const jsaved = JThrowable.take(); LayerManagerEventHandler.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        LayerManagerEventHandler.jclinitDone = true;
        LayerManagerEventHandler.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: LayerManagerEventHandler | null = null;
    static get instance(): LayerManagerEventHandler | null {
        LayerManagerEventHandler.jclinit();
        return LayerManagerEventHandler.jv_instance;
    }
    static set instance(value: LayerManagerEventHandler | null) {
        LayerManagerEventHandler.jclinit();
        LayerManagerEventHandler.jv_instance = value;
    }
    static jclinit_instance(): void {
        LayerManagerEventHandler.jv_instance = new LayerManagerEventHandler().jinit_LayerManagerEventHandler_0();
    }
    list: BasicArrayList | null = null;
    CREATE: string | null = null;
    DELETE: string | null = null;

    jfields_LayerManagerEventHandler(): void {
    this.list = new BasicArrayListD().jinit_BasicArrayListD_0();
    this.CREATE = "Create";
    this.DELETE = "Delete";
    }
    

    static getInstance(): LayerManagerEventHandler | null {
        return LayerManagerEventHandler.instance;
    }
    

    jinit_LayerManagerEventHandler_0(): LayerManagerEventHandler {
        if (JThrowable.pending !== null) return this;
        super.jinit_BasicEventHandler_0();
        this.jfields_LayerManagerEventHandler();
        return this;
    }
    

    addListener(layerManagerEventListener: LayerManagerEventListener | null): void {
        if (JThrowable.pending !== null) return;
        if (!this.list!.contains(layerManagerEventListener)) { if (JThrowable.pending !== null) return;
            this.list!.add(layerManagerEventListener); if (JThrowable.pending !== null) return;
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
                let layerManagerEventListener: LayerManagerEventListener | null = changetype<LayerManagerEventListener | null>(JArrays.getn(jnn(this.list).objectArray, index)); if (JThrowable.pending !== null) break;
                jnn(layerManagerEventListener).onCreateLayerManagerEvent(changetype<LayerManagerEvent | null>(eventObject)); if (JThrowable.pending !== null) break;
            } while (false); if (JThrowable.pending != null && JThrowable.pending !== JThrowable.RETURN_SIGNAL) {
                let e: JException | null = changetype<JException | null>(JThrowable.take());
                this.logUtil!.put(this.commonStrings!.EXCEPTION, this, jnp<EventStrings | null>(EventStrings.getInstance()).FIRE_EVENT, e); if (JThrowable.pending !== null) return;
            } if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
        super.fireEvent(eventObject); if (JThrowable.pending !== null) return;
    }
    

    fireDeleteEvent(eventObject: AllBinaryEventObject | null): void {
        if (JThrowable.pending !== null) return;
        for (let index: i32 = this.list!.size(); (--index >= 0) && JThrowable.pending === null; ) {
            do {
                let layerManagerEventListener: LayerManagerEventListener | null = changetype<LayerManagerEventListener | null>(JArrays.getn(jnn(this.list).objectArray, index)); if (JThrowable.pending !== null) break;
                jnn(layerManagerEventListener).onDeleteLayerManagerEvent(changetype<LayerManagerEvent | null>(eventObject)); if (JThrowable.pending !== null) break;
            } while (false); if (JThrowable.pending != null && JThrowable.pending !== JThrowable.RETURN_SIGNAL) {
                let e: JException | null = changetype<JException | null>(JThrowable.take());
                this.logUtil!.put(this.commonStrings!.EXCEPTION, this, jnp<EventStrings | null>(EventStrings.getInstance()).FIRE_EVENT, e); if (JThrowable.pending !== null) return;
            } if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
        let eventListenerInterfaceList: BasicArrayList | null = this.eventListenerInterfaceList;
        let eventListenerInterface: EventListenerInterface | null = null;
        let layerManagerEventListenerInterface: LayerManagerEventListenerInterface | null = null;
        let listenerIndex: i32 = 0;
        while ((listenerIndex < eventListenerInterfaceList!.size()) && JThrowable.pending === null) {
            do {
                { const jt = changetype<EventListenerInterface | null>(JArrays.getn(jnn(eventListenerInterfaceList).objectArray, listenerIndex)); if (JThrowable.pending !== null) break; eventListenerInterface = jt; }; if (JThrowable.pending !== null) break;
                layerManagerEventListenerInterface = (changetype<LayerManagerEventListenerInterface | null>(eventListenerInterface));
                jnn(layerManagerEventListenerInterface).onDeleteLayerManagerEvent(changetype<LayerManagerEvent | null>(eventObject)); if (JThrowable.pending !== null) break;
            } while (false); if (JThrowable.pending != null && JThrowable.pending !== JThrowable.RETURN_SIGNAL) {
                let e: JException | null = changetype<JException | null>(JThrowable.take());
                this.logUtil!.put(this.commonStrings!.EXCEPTION, this, jnp<EventStrings | null>(EventStrings.getInstance()).FIRE_EVENT, e); if (JThrowable.pending !== null) return;
            } if (JThrowable.pending !== null) return;
            listenerIndex++;
        } if (JThrowable.pending !== null) return;
    }
    

    process(eventObject: AllBinaryEventObject | null, eventListenerInterface: EventListenerInterface | null): void {
        if (JThrowable.pending !== null) return;
        let layerManagerEventListenerInterface: LayerManagerEventListenerInterface | null = (changetype<LayerManagerEventListenerInterface | null>(eventListenerInterface));
        layerManagerEventListenerInterface!.onCreateLayerManagerEvent(changetype<LayerManagerEvent | null>(eventObject)); if (JThrowable.pending !== null) return;
    }
}

