/*
 * 
 * AllBinary Open License Version 1 
 * Copyright (c) 2022 AllBinary 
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
// package org.allbinary.media.graphics.geography.map
// import org.allbinary.game.layer.AllBinaryGameLayer
// import org.allbinary.logic.util.event.EventListenerInterface
// import org.allbinary.logic.util.event.handler.BasicEventHandler
// import org.allbinary.logic.util.event.EventStrings
// import org.allbinary.util.BasicArrayList
// import org.allbinary.util.BasicArrayListD

@global export class GeographicMapEventHandler extends BasicEventHandler {

    jclassName(): string {
        return "org.allbinary.media.graphics.geography.map.GeographicMapEventHandler";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (GeographicMapEventHandler.jclinitDone) return;
        const jsaved = JThrowable.take(); GeographicMapEventHandler.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        GeographicMapEventHandler.jclinitDone = true;
        GeographicMapEventHandler.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: GeographicMapEventHandler | null = null;
    static get instance(): GeographicMapEventHandler | null {
        GeographicMapEventHandler.jclinit();
        return GeographicMapEventHandler.jv_instance;
    }
    static set instance(value: GeographicMapEventHandler | null) {
        GeographicMapEventHandler.jclinit();
        GeographicMapEventHandler.jv_instance = value;
    }
    static jclinit_instance(): void {
        GeographicMapEventHandler.jv_instance = new GeographicMapEventHandler().jinit_GeographicMapEventHandler_0();
    }
    list: BasicArrayList | null = null;

    jfields_GeographicMapEventHandler(): void {
    this.list = new BasicArrayListD().jinit_BasicArrayListD_0();
    }
    

    static getInstance(): GeographicMapEventHandler | null {
        return GeographicMapEventHandler.instance;
    }
    

    jinit_GeographicMapEventHandler_0(): GeographicMapEventHandler {
        if (JThrowable.pending !== null) return this;
        super.jinit_BasicEventHandler_0();
        this.jfields_GeographicMapEventHandler();
        return this;
    }
    

    addListener(gameLayer: AllBinaryGameLayer | null): void {
        if (JThrowable.pending !== null) return;
        if (!this.list!.contains(gameLayer)) { if (JThrowable.pending !== null) return;
            this.list!.add(gameLayer); if (JThrowable.pending !== null) return;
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
    

    fireEvent_0(): void {
        if (JThrowable.pending !== null) return;
        for (let index: i32 = this.list!.size(); (--index >= 0) && JThrowable.pending === null; ) {
            do {
                let gameLayer: AllBinaryGameLayer | null = changetype<AllBinaryGameLayer | null>(jnn(this.list).get(index)); if (JThrowable.pending !== null) break;
                jnn(gameLayer).move(); if (JThrowable.pending !== null) break;
            } while (false); if (JThrowable.pending != null && JThrowable.pending !== JThrowable.RETURN_SIGNAL) {
                let e: JException | null = changetype<JException | null>(JThrowable.take());
                this.logUtil!.put(this.commonStrings!.EXCEPTION, this, jnp<EventStrings | null>(EventStrings.getInstance()).FIRE_EVENT, e); if (JThrowable.pending !== null) return;
            } if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
}

