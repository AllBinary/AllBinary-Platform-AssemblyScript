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
// import org.allbinary.game.input.LocalPlayerInputIdFactory
// import org.allbinary.logic.util.event.EventListenerInterface

@global export class DownGameKeyEventHandler extends DownGameKeyEventHandlerBase {

    jclassName(): string {
        return "org.allbinary.game.input.event.DownGameKeyEventHandler";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (DownGameKeyEventHandler.jclinitDone) return;
        const jsaved = JThrowable.take(); DownGameKeyEventHandler.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        DownGameKeyEventHandler.jclinitDone = true;
        DownGameKeyEventHandler.jclinit_instance(); if (JThrowable.pending !== null) return;
        DownGameKeyEventHandler.jclinit_instanceArray(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: DownGameKeyEventHandler | null = null;
    static get instance(): DownGameKeyEventHandler | null {
        DownGameKeyEventHandler.jclinit();
        return DownGameKeyEventHandler.jv_instance;
    }
    static set instance(value: DownGameKeyEventHandler | null) {
        DownGameKeyEventHandler.jclinit();
        DownGameKeyEventHandler.jv_instance = value;
    }
    static jclinit_instance(): void {
        DownGameKeyEventHandler.jv_instance = new DownGameKeyEventHandler().jinit_DownGameKeyEventHandler_0();
    }
    @lazy static jv_instanceArray: StaticArray<DownGameKeyEventHandlerBase | null> | null = null;
    static get instanceArray(): StaticArray<DownGameKeyEventHandlerBase | null> | null {
        DownGameKeyEventHandler.jclinit();
        return DownGameKeyEventHandler.jv_instanceArray;
    }
    static set instanceArray(value: StaticArray<DownGameKeyEventHandlerBase | null> | null) {
        DownGameKeyEventHandler.jclinit();
        DownGameKeyEventHandler.jv_instanceArray = value;
    }
    static jclinit_instanceArray(): void {
        DownGameKeyEventHandler.jv_instanceArray = StaticArray.fromArray<DownGameKeyEventHandlerBase | null>([new DownGameKeyEventHandlerBase().jinit_DownGameKeyEventHandlerBase_0(), new DownGameKeyEventHandlerBase().jinit_DownGameKeyEventHandlerBase_0(), new DownGameKeyEventHandlerBase().jinit_DownGameKeyEventHandlerBase_0(), new DownGameKeyEventHandlerBase().jinit_DownGameKeyEventHandlerBase_0(), new DownGameKeyEventHandlerBase().jinit_DownGameKeyEventHandlerBase_0(), new DownGameKeyEventHandlerBase().jinit_DownGameKeyEventHandlerBase_0()]);
    }
    playerInputIdFactory: LocalPlayerInputIdFactory | null = null;

    jfields_DownGameKeyEventHandler(): void {
    this.playerInputIdFactory = LocalPlayerInputIdFactory.getInstance();
    }
    

    static getInstance(): DownGameKeyEventHandler | null {
        return DownGameKeyEventHandler.instance;
    }
    

    getInstanceForDevice(deviceId: i32): DownGameKeyEventHandlerBase | null {
        if (JThrowable.pending !== null) return null;
        let playerInputId: i32 = this.playerInputIdFactory!.getPlayerForDevice(deviceId); if (JThrowable.pending !== null) return null;
        return JArrays.get(DownGameKeyEventHandler.instanceArray, playerInputId);
    }
    

    getInstanceForPlayer(playerInputId: i32): DownGameKeyEventHandlerBase | null {
        return JArrays.get(DownGameKeyEventHandler.instanceArray, playerInputId);
    }
    

    jinit_DownGameKeyEventHandler_0(): DownGameKeyEventHandler {
        if (JThrowable.pending !== null) return this;
        super.jinit_DownGameKeyEventHandlerBase_0();
        this.jfields_DownGameKeyEventHandler();
        return this;
    }
    

    removeAllListeners(): void {
        if (JThrowable.pending !== null) return;
        super.removeAllListeners(); if (JThrowable.pending !== null) return;
        for (let index: i32 = DownGameKeyEventHandler.instanceArray!.length - 1; index >= 0; index--) {
            jnp(JArrays.get(DownGameKeyEventHandler.instanceArray, index)).removeAllListeners(); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
    

    removeListenerSingleThreaded(eventListenerInterface: EventListenerInterface | null): void {
        if (JThrowable.pending !== null) return;
        super.removeListenerSingleThreaded(eventListenerInterface); if (JThrowable.pending !== null) return;
        for (let index: i32 = DownGameKeyEventHandler.instanceArray!.length - 1; index >= 0; index--) {
            jnp(JArrays.get(DownGameKeyEventHandler.instanceArray, index)).removeListenerSingleThreaded(eventListenerInterface); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
    

    removeListener(eventListenerInterface: EventListenerInterface | null): void {
        if (JThrowable.pending !== null) return;
        super.removeListener(eventListenerInterface); if (JThrowable.pending !== null) return;
        for (let index: i32 = DownGameKeyEventHandler.instanceArray!.length - 1; index >= 0; index--) {
            jnp(JArrays.get(DownGameKeyEventHandler.instanceArray, index)).removeListener(eventListenerInterface); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
}

