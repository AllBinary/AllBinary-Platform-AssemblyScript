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
// package org.allbinary.input.motion.button
// import org.allbinary.game.input.InputFactory
// import org.allbinary.logic.NullUtil

@global export class CancelTouchButtonInputFactory extends JObject {

    jclassName(): string {
        return "org.allbinary.input.motion.button.CancelTouchButtonInputFactory";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (CancelTouchButtonInputFactory.jclinitDone) return;
        const jsaved = JThrowable.take(); CancelTouchButtonInputFactory.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        CancelTouchButtonInputFactory.jclinitDone = true;
        CancelTouchButtonInputFactory.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: Object | null = null;
    static get instance(): Object | null {
        CancelTouchButtonInputFactory.jclinit();
        return CancelTouchButtonInputFactory.jv_instance;
    }
    static set instance(value: Object | null) {
        CancelTouchButtonInputFactory.jclinit();
        CancelTouchButtonInputFactory.jv_instance = value;
    }
    static jclinit_instance(): void {
        CancelTouchButtonInputFactory.jv_instance = jnp<NullUtil | null>(NullUtil.getInstance()).NULL_OBJECT;
    }
    cancelInputArray: StaticArray<TouchButtonInput | null> | null = null;

    jfields_CancelTouchButtonInputFactory(): void {
    this.cancelInputArray = new StaticArray<TouchButtonInput | null>(jnp<InputFactory | null>(InputFactory.getInstance()).MAX);
    }
    

    static getInstance(): CancelTouchButtonInputFactory | null {
        if (JThrowable.pending !== null) return null;
        if (CancelTouchButtonInputFactory.instance == changetype<Object | null>(jnp<NullUtil | null>(NullUtil.getInstance()).NULL_OBJECT)) { if (JThrowable.pending !== null) return null;
            { const jt = new CancelTouchButtonInputFactory().jinit_CancelTouchButtonInputFactory_0(); if (JThrowable.pending !== null) return null; CancelTouchButtonInputFactory.instance = jt; }; if (JThrowable.pending !== null) return null;
        } if (JThrowable.pending !== null) return null;
        return changetype<CancelTouchButtonInputFactory | null>(CancelTouchButtonInputFactory.instance);
    }
    

    jinit_CancelTouchButtonInputFactory_0(): CancelTouchButtonInputFactory {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        this.jfields_CancelTouchButtonInputFactory();
        let basicTouchInputFactory: BasicTouchInputFactory | null = BasicTouchInputFactory.getInstance(); if (JThrowable.pending !== null) return this;
        for (let index: i32 = this.cancelInputArray!.length - 1; index >= 0; index--) {
            JArrays.put(this.cancelInputArray, index, basicTouchInputFactory!.NONE); if (JThrowable.pending !== null) return this;
        } if (JThrowable.pending !== null) return this;
        JArrays.put(this.cancelInputArray, basicTouchInputFactory!.UP!.getSourceId(), basicTouchInputFactory!.DOWN); if (JThrowable.pending !== null) return this;
        JArrays.put(this.cancelInputArray, basicTouchInputFactory!.DOWN!.getSourceId(), basicTouchInputFactory!.UP); if (JThrowable.pending !== null) return this;
        JArrays.put(this.cancelInputArray, basicTouchInputFactory!.LEFT!.getSourceId(), basicTouchInputFactory!.RIGHT); if (JThrowable.pending !== null) return this;
        JArrays.put(this.cancelInputArray, basicTouchInputFactory!.RIGHT!.getSourceId(), basicTouchInputFactory!.LEFT); if (JThrowable.pending !== null) return this;
        return this;
    }
    

    getCancel(touchButtonInput: TouchButtonInput | null): TouchButtonInput | null {
        if (JThrowable.pending !== null) return null;
        return JArrays.get(this.cancelInputArray, touchButtonInput!.getSourceId());
    }
}

