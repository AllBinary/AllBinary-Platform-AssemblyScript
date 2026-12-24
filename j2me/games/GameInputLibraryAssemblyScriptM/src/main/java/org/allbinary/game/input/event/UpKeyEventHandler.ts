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

@global export class UpKeyEventHandler extends UpKeyEventHandlerBase {

    jclassName(): string {
        return "org.allbinary.game.input.event.UpKeyEventHandler";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (UpKeyEventHandler.jclinitDone) return;
        const jsaved = JThrowable.take(); UpKeyEventHandler.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        UpKeyEventHandler.jclinitDone = true;
        UpKeyEventHandler.jclinit_instance(); if (JThrowable.pending !== null) return;
        UpKeyEventHandler.jclinit_instanceArray(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: UpKeyEventHandler | null = null;
    static get instance(): UpKeyEventHandler | null {
        UpKeyEventHandler.jclinit();
        return UpKeyEventHandler.jv_instance;
    }
    static set instance(value: UpKeyEventHandler | null) {
        UpKeyEventHandler.jclinit();
        UpKeyEventHandler.jv_instance = value;
    }
    static jclinit_instance(): void {
        UpKeyEventHandler.jv_instance = new UpKeyEventHandler().jinit_UpKeyEventHandler_0();
    }
    @lazy static jv_instanceArray: StaticArray<UpKeyEventHandlerBase | null> | null = null;
    static get instanceArray(): StaticArray<UpKeyEventHandlerBase | null> | null {
        UpKeyEventHandler.jclinit();
        return UpKeyEventHandler.jv_instanceArray;
    }
    static set instanceArray(value: StaticArray<UpKeyEventHandlerBase | null> | null) {
        UpKeyEventHandler.jclinit();
        UpKeyEventHandler.jv_instanceArray = value;
    }
    static jclinit_instanceArray(): void {
        UpKeyEventHandler.jv_instanceArray = StaticArray.fromArray<UpKeyEventHandlerBase | null>([new UpKeyEventHandlerBase().jinit_UpKeyEventHandlerBase_0(), new UpKeyEventHandlerBase().jinit_UpKeyEventHandlerBase_0(), new UpKeyEventHandlerBase().jinit_UpKeyEventHandlerBase_0(), new UpKeyEventHandlerBase().jinit_UpKeyEventHandlerBase_0(), new UpKeyEventHandlerBase().jinit_UpKeyEventHandlerBase_0(), new UpKeyEventHandlerBase().jinit_UpKeyEventHandlerBase_0()]);
    }
    playerInputIdFactory: LocalPlayerInputIdFactory | null = null;

    jfields_UpKeyEventHandler(): void {
    this.playerInputIdFactory = LocalPlayerInputIdFactory.getInstance();
    }
    

    static getInstance(): UpKeyEventHandler | null {
        return UpKeyEventHandler.instance;
    }
    

    getInstanceForDevice(deviceId: i32): UpKeyEventHandlerBase | null {
        if (JThrowable.pending !== null) return null;
        let playerInputId: i32 = this.playerInputIdFactory!.getPlayerForDevice(deviceId); if (JThrowable.pending !== null) return null;
        return JArrays.get(UpKeyEventHandler.instanceArray, playerInputId);
    }
    

    getInstanceForPlayer(playerInputId: i32): UpKeyEventHandlerBase | null {
        return JArrays.get(UpKeyEventHandler.instanceArray, playerInputId);
    }
    

    jinit_UpKeyEventHandler_0(): UpKeyEventHandler {
        if (JThrowable.pending !== null) return this;
        super.jinit_UpKeyEventHandlerBase_0();
        this.jfields_UpKeyEventHandler();
        return this;
    }
    

    removeAllListeners(): void {
        if (JThrowable.pending !== null) return;
        super.removeAllListeners(); if (JThrowable.pending !== null) return;
        for (let index: i32 = UpKeyEventHandler.instanceArray!.length - 1; index >= 0; index--) {
            jnp(JArrays.get(UpKeyEventHandler.instanceArray, index)).removeAllListeners(); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
    

    removeListenerSingleThreaded(eventListenerInterface: EventListenerInterface | null): void {
        if (JThrowable.pending !== null) return;
        super.removeListenerSingleThreaded(eventListenerInterface); if (JThrowable.pending !== null) return;
        for (let index: i32 = UpKeyEventHandler.instanceArray!.length - 1; index >= 0; index--) {
            jnp(JArrays.get(UpKeyEventHandler.instanceArray, index)).removeListenerSingleThreaded(eventListenerInterface); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
    

    removeListener(eventListenerInterface: EventListenerInterface | null): void {
        if (JThrowable.pending !== null) return;
        super.removeListener(eventListenerInterface); if (JThrowable.pending !== null) return;
        for (let index: i32 = UpKeyEventHandler.instanceArray!.length - 1; index >= 0; index--) {
            jnp(JArrays.get(UpKeyEventHandler.instanceArray, index)).removeListener(eventListenerInterface); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
}

