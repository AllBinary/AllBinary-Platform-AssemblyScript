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
// package org.allbinary.game.displayable
// import org.allbinary.graphics.displayable.event.DisplayChangeEventHandler
// import org.allbinary.graphics.displayable.event.DisplayChangeEventListener
// import org.allbinary.logic.util.event.handler.BasicEventHandler
// import org.allbinary.util.BasicArrayList
// import org.allbinary.util.BasicArrayListD

@global export class GameLevelDisplayChangeEventListenersFactory extends JObject {

    jclassName(): string {
        return "org.allbinary.game.displayable.GameLevelDisplayChangeEventListenersFactory";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (GameLevelDisplayChangeEventListenersFactory.jclinitDone) return;
        const jsaved = JThrowable.take(); GameLevelDisplayChangeEventListenersFactory.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        GameLevelDisplayChangeEventListenersFactory.jclinitDone = true;
        GameLevelDisplayChangeEventListenersFactory.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: GameLevelDisplayChangeEventListenersFactory | null = null;
    static get instance(): GameLevelDisplayChangeEventListenersFactory | null {
        GameLevelDisplayChangeEventListenersFactory.jclinit();
        return GameLevelDisplayChangeEventListenersFactory.jv_instance;
    }
    static set instance(value: GameLevelDisplayChangeEventListenersFactory | null) {
        GameLevelDisplayChangeEventListenersFactory.jclinit();
        GameLevelDisplayChangeEventListenersFactory.jv_instance = value;
    }
    static jclinit_instance(): void {
        GameLevelDisplayChangeEventListenersFactory.jv_instance = new GameLevelDisplayChangeEventListenersFactory().jinit_GameLevelDisplayChangeEventListenersFactory_0();
    }
    list: BasicArrayList | null = null;

    jfields_GameLevelDisplayChangeEventListenersFactory(): void {
    this.list = new BasicArrayListD().jinit_BasicArrayListD_0();
    }

    jinit_GameLevelDisplayChangeEventListenersFactory_0(): GameLevelDisplayChangeEventListenersFactory {
        super.jinit_JObject_0();
        this.jfields_GameLevelDisplayChangeEventListenersFactory();
        return this;
    }
    

    static getInstance(): GameLevelDisplayChangeEventListenersFactory | null {
        return GameLevelDisplayChangeEventListenersFactory.instance;
    }
    

    add(displayChangeEventListener: DisplayChangeEventListener | null): void {
        if (JThrowable.pending !== null) return;
        this.list!.add(displayChangeEventListener); if (JThrowable.pending !== null) return;
        jnp<DisplayChangeEventHandler | null>(DisplayChangeEventHandler.getInstance()).addListenerInterface(displayChangeEventListener); if (JThrowable.pending !== null) return;
    }
    

    clear(): void {
        if (JThrowable.pending !== null) return;
        let displayChangeEventHandler: BasicEventHandler | null = DisplayChangeEventHandler.getInstance(); if (JThrowable.pending !== null) return;
        let displayChangeEventListener: DisplayChangeEventListener | null = null;
        for (let index: i32 = this.list!.size(); (--index >= 0) && JThrowable.pending === null; ) {
            displayChangeEventListener = changetype<DisplayChangeEventListener | null>(JArrays.get(this.list!.objectArray, index)); if (JThrowable.pending !== null) return;
            displayChangeEventHandler!.removeListener(displayChangeEventListener); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
        this.list!.clear(); if (JThrowable.pending !== null) return;
    }
}

