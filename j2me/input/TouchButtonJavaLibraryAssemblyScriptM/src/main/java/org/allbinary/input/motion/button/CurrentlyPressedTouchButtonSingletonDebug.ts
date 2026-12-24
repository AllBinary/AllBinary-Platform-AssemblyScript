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
// import org.allbinary.graphics.GPoint
// import org.allbinary.logic.string.StringMaker
// import org.allbinary.logic.string.StringUtil
// import org.allbinary.string.CommonSeps

@global export class CurrentlyPressedTouchButtonSingletonDebug extends CurrentlyPressedTouchButtonSingleton {

    jclassName(): string {
        return "org.allbinary.input.motion.button.CurrentlyPressedTouchButtonSingletonDebug";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (CurrentlyPressedTouchButtonSingletonDebug.jclinitDone) return;
        const jsaved = JThrowable.take(); CurrentlyPressedTouchButtonSingletonDebug.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        CurrentlyPressedTouchButtonSingletonDebug.jclinitDone = true;
        CurrentlyPressedTouchButtonSingletonDebug.jclinit_instanceC(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instanceC: CurrentlyPressedTouchButtonSingletonDebug | null = null;
    static get instanceC(): CurrentlyPressedTouchButtonSingletonDebug | null {
        CurrentlyPressedTouchButtonSingletonDebug.jclinit();
        return CurrentlyPressedTouchButtonSingletonDebug.jv_instanceC;
    }
    static set instanceC(value: CurrentlyPressedTouchButtonSingletonDebug | null) {
        CurrentlyPressedTouchButtonSingletonDebug.jclinit();
        CurrentlyPressedTouchButtonSingletonDebug.jv_instanceC = value;
    }
    static jclinit_instanceC(): void {
        CurrentlyPressedTouchButtonSingletonDebug.jv_instanceC = new CurrentlyPressedTouchButtonSingletonDebug().jinit_CurrentlyPressedTouchButtonSingletonDebug_0();
    }
    string: string | null = null;
    listString: string | null = null;
    appendText: string | null = null;
    PRESSED_AND_FIRED: string | null = null;
    PRESSED_AND_NOT_FIRED: string | null = null;
    ASSOCIATED_RELEASED_AND_FIRED: string | null = null;
    RELEASED_AND_FIRED: string | null = null;
    RELEASED_AND_FIRED_2: string | null = null;
    RELEASED_AND_NOT_FIRED: string | null = null;

    jfields_CurrentlyPressedTouchButtonSingletonDebug(): void {
    this.string = jnp<StringUtil | null>(StringUtil.getInstance()).EMPTY_STRING;
    this.listString = jnp<StringUtil | null>(StringUtil.getInstance()).EMPTY_STRING;
    this.appendText = jnp<StringUtil | null>(StringUtil.getInstance()).EMPTY_STRING;
    this.PRESSED_AND_FIRED = "pressed & fired";
    this.PRESSED_AND_NOT_FIRED = "pressed in button but not fired";
    this.ASSOCIATED_RELEASED_AND_FIRED = "assoc. rel & fired";
    this.RELEASED_AND_FIRED = "rel & fired 1";
    this.RELEASED_AND_FIRED_2 = "rel & fired 2";
    this.RELEASED_AND_NOT_FIRED = "rel & not fired";
    }

    jinit_CurrentlyPressedTouchButtonSingletonDebug_0(): CurrentlyPressedTouchButtonSingletonDebug {
        super.jinit_CurrentlyPressedTouchButtonSingleton_0();
        this.jfields_CurrentlyPressedTouchButtonSingletonDebug();
        return this;
    }
    

    static getInstance(): CurrentlyPressedTouchButtonSingleton | null {
        return CurrentlyPressedTouchButtonSingletonDebug.instanceC;
    }
    

    appendTouchButtonInput(append: string | null, touchButtonInput: TouchButtonInput | null): void {
        if (JThrowable.pending !== null) return;
        let stringBuffer: StringMaker | null = new StringMaker().jinit_StringMaker_0(); if (JThrowable.pending !== null) return;
        stringBuffer!.append(JObject.jtoString(touchButtonInput)); if (JThrowable.pending !== null) return;
        stringBuffer!.append(jnp<CommonSeps | null>(CommonSeps.getInstance()).SPACE); if (JThrowable.pending !== null) return;
        stringBuffer!.append(append); if (JThrowable.pending !== null) return;
        { const jt = JObject.jtoString(stringBuffer); if (JThrowable.pending !== null) return; this.appendText = jt; }; if (JThrowable.pending !== null) return;
        { const jt = JObject.jtoString(jnp(new StringMaker().jinit_StringMaker_0()!.append(this.listString)).append(this.appendText)); if (JThrowable.pending !== null) return; this.string = jt; }; if (JThrowable.pending !== null) return;
    }
    

    append(append: string | null): void {
        if (JThrowable.pending !== null) return;
        { const jt = JObject.jtoString(jnp(new StringMaker().jinit_StringMaker_0()!.append(this.appendText)).append(append)); if (JThrowable.pending !== null) return; this.appendText = jt; }; if (JThrowable.pending !== null) return;
        { const jt = JObject.jtoString(jnp(new StringMaker().jinit_StringMaker_0()!.append(this.listString)).append(this.appendText)); if (JThrowable.pending !== null) return; this.string = jt; }; if (JThrowable.pending !== null) return;
    }
    

    clearLog(x: i32, y: i32): void {
        if (JThrowable.pending !== null) return;
        { const jt = JObject.jtoString(jnp(new StringMaker().jinit_StringMaker_0()!.append(GPoint.toStringStatic(x, y, 0))).append(jnp<CommonSeps | null>(CommonSeps.getInstance()).SPACE)); if (JThrowable.pending !== null) return; this.appendText = jt; }; if (JThrowable.pending !== null) return;
        { const jt = JObject.jtoString(jnp(new StringMaker().jinit_StringMaker_0()!.append(this.listString)).append(this.appendText)); if (JThrowable.pending !== null) return; this.string = jt; }; if (JThrowable.pending !== null) return;
    }
    

    releaseAndNotFired(): void {
        if (JThrowable.pending !== null) return;
        this.append(this.RELEASED_AND_NOT_FIRED); if (JThrowable.pending !== null) return;
    }
    

    releaseAndFired(touchButtonInput: TouchButtonInput | null): void {
        if (JThrowable.pending !== null) return;
        this.appendTouchButtonInput(this.RELEASED_AND_FIRED, touchButtonInput); if (JThrowable.pending !== null) return;
    }
    

    releaseAndFired2(touchButtonInput: TouchButtonInput | null): void {
        if (JThrowable.pending !== null) return;
        this.appendTouchButtonInput(this.RELEASED_AND_FIRED_2, touchButtonInput); if (JThrowable.pending !== null) return;
    }
    

    releaseAndFiredAssociated(touchButtonInput: TouchButtonInput | null): void {
        if (JThrowable.pending !== null) return;
        this.appendTouchButtonInput(this.ASSOCIATED_RELEASED_AND_FIRED, touchButtonInput); if (JThrowable.pending !== null) return;
    }
    

    pressedAndFired(touchButtonInput: TouchButtonInput | null): void {
        if (JThrowable.pending !== null) return;
        this.appendTouchButtonInput(this.PRESSED_AND_FIRED, touchButtonInput); if (JThrowable.pending !== null) return;
    }
    

    pressedAndNotFired(touchButtonInput: TouchButtonInput | null): void {
        if (JThrowable.pending !== null) return;
        this.appendTouchButtonInput(this.PRESSED_AND_NOT_FIRED, touchButtonInput); if (JThrowable.pending !== null) return;
    }
    

    removeAt(index: i32): TouchButtonInput | null {
        if (JThrowable.pending !== null) return null;
        let touchButtonInput: TouchButtonInput | null = super.removeAt(index); if (JThrowable.pending !== null) return null;
        { const jt = JObject.jtoString(this.list); if (JThrowable.pending !== null) return null; this.listString = jt; }; if (JThrowable.pending !== null) return null;
        { const jt = JObject.jtoString(jnp(new StringMaker().jinit_StringMaker_0()!.append(this.listString)).append(this.appendText)); if (JThrowable.pending !== null) return null; this.string = jt; }; if (JThrowable.pending !== null) return null;
        return touchButtonInput;
    }
    

    remove(touchButtonInput: TouchButtonInput | null): bool {
        if (JThrowable.pending !== null) return false;
        let isRemoved: bool = super.remove(touchButtonInput); if (JThrowable.pending !== null) return false;
        { const jt = JObject.jtoString(this.list); if (JThrowable.pending !== null) return false; this.listString = jt; }; if (JThrowable.pending !== null) return false;
        { const jt = JObject.jtoString(jnp(new StringMaker().jinit_StringMaker_0()!.append(this.listString)).append(this.appendText)); if (JThrowable.pending !== null) return false; this.string = jt; }; if (JThrowable.pending !== null) return false;
        return isRemoved;
    }
    

    add(touchButtonInput: TouchButtonInput | null): void {
        if (JThrowable.pending !== null) return;
        super.add(touchButtonInput); if (JThrowable.pending !== null) return;
        { const jt = JObject.jtoString(this.list); if (JThrowable.pending !== null) return; this.listString = jt; }; if (JThrowable.pending !== null) return;
        { const jt = JObject.jtoString(jnp(new StringMaker().jinit_StringMaker_0()!.append(this.listString)).append(this.appendText)); if (JThrowable.pending !== null) return; this.string = jt; }; if (JThrowable.pending !== null) return;
    }
    

    toString(): string | null {
        return this.string;
    }
}

