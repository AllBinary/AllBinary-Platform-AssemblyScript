/*
 * 
 * AllBinary Open License Version 1 
 * Copyright (c) 2003 AllBinary 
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
// package org.allbinary.game.layer.capital.event
// import org.allbinary.game.identification.Group

@global export class CapitalEventHandlerFactory extends JObject {

    jclassName(): string {
        return "org.allbinary.game.layer.capital.event.CapitalEventHandlerFactory";
    }

    @lazy static jclinitDone: bool = false;
    @lazy static jv_capitalEventHandlerArray: StaticArray<CapitalEventHandler | null> | null = null;
    static get capitalEventHandlerArray(): StaticArray<CapitalEventHandler | null> | null {
        CapitalEventHandlerFactory.jclinit();
        return CapitalEventHandlerFactory.jv_capitalEventHandlerArray;
    }
    static set capitalEventHandlerArray(value: StaticArray<CapitalEventHandler | null> | null) {
        CapitalEventHandlerFactory.jclinit();
        CapitalEventHandlerFactory.jv_capitalEventHandlerArray = value;
    }
    static jclinit_capitalEventHandlerArray(): void {
        CapitalEventHandlerFactory.jv_capitalEventHandlerArray = new StaticArray<CapitalEventHandler | null>(10);
    }

    jinit_CapitalEventHandlerFactory_0(): CapitalEventHandlerFactory {
        super.jinit_JObject_0();
        return this;
    }
    

    static jclinit(): void {
        if (CapitalEventHandlerFactory.jclinitDone) return;
        const jsaved = JThrowable.take(); CapitalEventHandlerFactory.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        CapitalEventHandlerFactory.jclinitDone = true;
        CapitalEventHandlerFactory.jclinit_capitalEventHandlerArray(); if (JThrowable.pending !== null) return;
        for (let index: i32 = CapitalEventHandlerFactory.capitalEventHandlerArray!.length - 1; index >= 0; index--) {
            JArrays.put(CapitalEventHandlerFactory.capitalEventHandlerArray, index, new CapitalEventHandler().jinit_CapitalEventHandler_0()); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
    

    static getInstance1(groupInterface: Group | null): CapitalEventHandler | null {
        if (JThrowable.pending !== null) return null;
        let groupId: i32 = (<i32>(groupInterface!.getGroupId())); if (JThrowable.pending !== null) return null;
        return JArrays.get(CapitalEventHandlerFactory.capitalEventHandlerArray, groupId);
    }
    

    static removeAll(): void {
        if (JThrowable.pending !== null) return;
        for (let index: i32 = CapitalEventHandlerFactory.capitalEventHandlerArray!.length - 1; index >= 0; index--) {
            jnp(JArrays.get(CapitalEventHandlerFactory.capitalEventHandlerArray, index)).removeAllListeners(); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
}

