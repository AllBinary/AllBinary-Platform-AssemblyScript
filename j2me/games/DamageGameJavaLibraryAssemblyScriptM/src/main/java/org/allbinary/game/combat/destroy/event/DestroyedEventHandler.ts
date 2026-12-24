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
// package org.allbinary.game.combat.destroy.event
// import org.allbinary.game.layer.special.CollidableDestroyableDamageableLayer
// import org.allbinary.logic.util.event.AllBinaryEventObject
// import org.allbinary.logic.util.event.EventListenerInterface
// import org.allbinary.logic.util.event.EventStrings
// import org.allbinary.logic.util.event.handler.BasicEventHandler
// import org.allbinary.util.BasicArrayList
// import org.allbinary.util.BasicArrayListD

@global export class DestroyedEventHandler extends BasicEventHandler {

    jclassName(): string {
        return "org.allbinary.game.combat.destroy.event.DestroyedEventHandler";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (DestroyedEventHandler.jclinitDone) return;
        const jsaved = JThrowable.take(); DestroyedEventHandler.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        DestroyedEventHandler.jclinitDone = true;
        DestroyedEventHandler.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: DestroyedEventHandler | null = null;
    static get instance(): DestroyedEventHandler | null {
        DestroyedEventHandler.jclinit();
        return DestroyedEventHandler.jv_instance;
    }
    static set instance(value: DestroyedEventHandler | null) {
        DestroyedEventHandler.jclinit();
        DestroyedEventHandler.jv_instance = value;
    }
    static jclinit_instance(): void {
        DestroyedEventHandler.jv_instance = new DestroyedEventHandler().jinit_DestroyedEventHandler_0();
    }
    list: BasicArrayList | null = null;

    jfields_DestroyedEventHandler(): void {
    this.list = new BasicArrayListD().jinit_BasicArrayListD_0();
    }
    

    static getInstance(): DestroyedEventHandler | null {
        return DestroyedEventHandler.instance;
    }
    

    jinit_DestroyedEventHandler_0(): DestroyedEventHandler {
        if (JThrowable.pending !== null) return this;
        super.jinit_BasicEventHandler_0();
        this.jfields_DestroyedEventHandler();
        return this;
    }
    

    addListener(collidableDestroyableDamageableLayer: CollidableDestroyableDamageableLayer | null): void {
        if (JThrowable.pending !== null) return;
        if (!this.list!.contains(collidableDestroyableDamageableLayer)) { if (JThrowable.pending !== null) return;
            this.list!.add(collidableDestroyableDamageableLayer); if (JThrowable.pending !== null) return;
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
                let collidableDestroyableDamageableLayer: CollidableDestroyableDamageableLayer | null = changetype<CollidableDestroyableDamageableLayer | null>(JArrays.getn(jnn(this.list).objectArray, index)); if (JThrowable.pending !== null) break;
                jnn(collidableDestroyableDamageableLayer).onDestroyed(changetype<DestroyedEvent | null>(eventObject)); if (JThrowable.pending !== null) break;
            } while (false); if (JThrowable.pending != null && JThrowable.pending !== JThrowable.RETURN_SIGNAL) {
                let e: JException | null = changetype<JException | null>(JThrowable.take());
                this.logUtil!.put(this.commonStrings!.EXCEPTION, this, jnp<EventStrings | null>(EventStrings.getInstance()).FIRE_EVENT, e); if (JThrowable.pending !== null) return;
            } if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
        super.fireEvent(eventObject); if (JThrowable.pending !== null) return;
    }
    

    process(eventObject: AllBinaryEventObject | null, eventListenerInterface: EventListenerInterface | null): void {
        if (JThrowable.pending !== null) return;
        let destroyedEventListenerInterface: DestroyedEventListenerInterface | null = changetype<DestroyedEventListenerInterface | null>(eventListenerInterface);
        destroyedEventListenerInterface!.onDestroyed(changetype<DestroyedEvent | null>(eventObject)); if (JThrowable.pending !== null) return;
    }
}

