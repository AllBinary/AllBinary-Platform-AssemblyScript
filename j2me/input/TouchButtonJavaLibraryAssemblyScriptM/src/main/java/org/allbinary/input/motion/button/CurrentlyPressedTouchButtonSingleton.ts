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
// import org.allbinary.util.BasicArrayList
// import org.allbinary.util.BasicArrayListD

@global export class CurrentlyPressedTouchButtonSingleton extends JObject {

    jclassName(): string {
        return "org.allbinary.input.motion.button.CurrentlyPressedTouchButtonSingleton";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (CurrentlyPressedTouchButtonSingleton.jclinitDone) return;
        const jsaved = JThrowable.take(); CurrentlyPressedTouchButtonSingleton.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        CurrentlyPressedTouchButtonSingleton.jclinitDone = true;
        CurrentlyPressedTouchButtonSingleton.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: CurrentlyPressedTouchButtonSingleton | null = null;
    static get instance(): CurrentlyPressedTouchButtonSingleton | null {
        CurrentlyPressedTouchButtonSingleton.jclinit();
        return CurrentlyPressedTouchButtonSingleton.jv_instance;
    }
    static set instance(value: CurrentlyPressedTouchButtonSingleton | null) {
        CurrentlyPressedTouchButtonSingleton.jclinit();
        CurrentlyPressedTouchButtonSingleton.jv_instance = value;
    }
    static jclinit_instance(): void {
        CurrentlyPressedTouchButtonSingleton.jv_instance = new CurrentlyPressedTouchButtonSingleton().jinit_CurrentlyPressedTouchButtonSingleton_0();
    }
    list: BasicArrayList | null = null;

    jfields_CurrentlyPressedTouchButtonSingleton(): void {
    this.list = new BasicArrayListD().jinit_BasicArrayListD_0();
    }
    

    static getInstance(): CurrentlyPressedTouchButtonSingleton | null {
        return CurrentlyPressedTouchButtonSingleton.instance;
    }
    

    jinit_CurrentlyPressedTouchButtonSingleton_0(): CurrentlyPressedTouchButtonSingleton {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        this.jfields_CurrentlyPressedTouchButtonSingleton();
        return this;
    }
    

    size(): i32 {
        if (JThrowable.pending !== null) return 0;
        return this.list!.size();
    }
    

    removeAt(index: i32): TouchButtonInput | null {
        if (JThrowable.pending !== null) return null;
        return changetype<TouchButtonInput | null>(this.list!.removeAt(index));
    }
    

    remove(touchButtonInput: TouchButtonInput | null): bool {
        if (JThrowable.pending !== null) return false;
        return this.list!.remove(touchButtonInput);
    }
    

    get(index: i32): TouchButtonInput | null {
        return changetype<TouchButtonInput | null>(JArrays.get(this.list!.objectArray, index));
    }
    

    contains(touchButtonInput: TouchButtonInput | null): bool {
        if (JThrowable.pending !== null) return false;
        return this.list!.contains(touchButtonInput);
    }
    

    add(touchButtonInput: TouchButtonInput | null): void {
        if (JThrowable.pending !== null) return;
        this.list!.add(touchButtonInput); if (JThrowable.pending !== null) return;
    }
}

