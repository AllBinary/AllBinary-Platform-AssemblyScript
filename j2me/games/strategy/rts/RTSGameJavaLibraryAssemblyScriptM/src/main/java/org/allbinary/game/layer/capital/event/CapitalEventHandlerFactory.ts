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
    @lazy static js_capitalEventHandlerArray: bool = false;
    static get capitalEventHandlerArray(): StaticArray<CapitalEventHandler | null> | null {
        CapitalEventHandlerFactory.jclinit();
        if (!CapitalEventHandlerFactory.js_capitalEventHandlerArray) {
            CapitalEventHandlerFactory.js_capitalEventHandlerArray = true;
            CapitalEventHandlerFactory.jv_capitalEventHandlerArray = new StaticArray<CapitalEventHandler | null>(10);
        }
        return CapitalEventHandlerFactory.jv_capitalEventHandlerArray;
    }
    static set capitalEventHandlerArray(value: StaticArray<CapitalEventHandler | null> | null) {
        CapitalEventHandlerFactory.jclinit();
        CapitalEventHandlerFactory.js_capitalEventHandlerArray = true;
        CapitalEventHandlerFactory.jv_capitalEventHandlerArray = value;
    }

    jinit_CapitalEventHandlerFactory_0(): CapitalEventHandlerFactory {
        super.jinit_JObject_0();
        return this;
    }
    

    static jclinit(): void {
        if (CapitalEventHandlerFactory.jclinitDone) return;
        CapitalEventHandlerFactory.jclinitDone = true;
        for (let index: i32 = CapitalEventHandlerFactory.capitalEventHandlerArray!.length - 1; index >= 0; index--) {
            CapitalEventHandlerFactory.capitalEventHandlerArray![index] = new CapitalEventHandler().jinit_CapitalEventHandler_0(); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
    

    static getInstance1(groupInterface: Group | null): CapitalEventHandler | null {
        let groupId: i32 = (<i32>(groupInterface!.getGroupId())); if (JThrowable.pending !== null) return null;
        return CapitalEventHandlerFactory.capitalEventHandlerArray![groupId];
    }
    

    static removeAll(): void {
        for (let index: i32 = CapitalEventHandlerFactory.capitalEventHandlerArray!.length - 1; index >= 0; index--) {
            CapitalEventHandlerFactory.capitalEventHandlerArray![index]!.removeAllListeners(); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
}

