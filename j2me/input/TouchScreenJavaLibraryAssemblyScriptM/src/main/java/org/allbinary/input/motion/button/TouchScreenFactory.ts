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
// import org.allbinary.logic.communication.log.LogUtil
// import org.allbinary.logic.string.StringMaker
// import org.allbinary.logic.string.StringUtil
// import org.allbinary.string.CommonStrings

@global export class TouchScreenFactory extends JObject {

    jclassName(): string {
        return "org.allbinary.input.motion.button.TouchScreenFactory";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (TouchScreenFactory.jclinitDone) return;
        const jsaved = JThrowable.take(); TouchScreenFactory.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        TouchScreenFactory.jclinitDone = true;
        TouchScreenFactory.jclinit_SINGLETON(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_SINGLETON: TouchScreenFactory | null = null;
    static get SINGLETON(): TouchScreenFactory | null {
        TouchScreenFactory.jclinit();
        return TouchScreenFactory.jv_SINGLETON;
    }
    static set SINGLETON(value: TouchScreenFactory | null) {
        TouchScreenFactory.jclinit();
        TouchScreenFactory.jv_SINGLETON = value;
    }
    static jclinit_SINGLETON(): void {
        TouchScreenFactory.jv_SINGLETON = new TouchScreenFactory().jinit_TouchScreenFactory_0();
    }
    logUtil: LogUtil | null = null;
    touch: bool = false;
    multiTouch: bool = false;
    multiTouchDistinct: bool = false;
    touchScreenType: TouchScreenType | null = null;

    jfields_TouchScreenFactory(): void {
    this.logUtil = LogUtil.getInstance();
    this.touch = false;
    this.multiTouch = false;
    this.multiTouchDistinct = false;
    this.touchScreenType = jnp<TouchScreenTypesFactory | null>(TouchScreenTypesFactory.getInstance()).NOTOUCH;
    }
    

    jinit_TouchScreenFactory_0(): TouchScreenFactory {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        this.jfields_TouchScreenFactory();
        do {
            this.setTouch(true); if (JThrowable.pending !== null) break;
            this.setMultiTouch(false); if (JThrowable.pending !== null) break;
        } while (false); if (JThrowable.pending != null && JThrowable.pending !== JThrowable.RETURN_SIGNAL) {
            let e: JException | null = changetype<JException | null>(JThrowable.take());
            let commonStrings: CommonStrings | null = CommonStrings.getInstance(); if (JThrowable.pending !== null) return this;
            this.logUtil!.put(commonStrings!.EXCEPTION, TouchScreenFactory.SINGLETON, commonStrings!.GET_INSTANCE, e); if (JThrowable.pending !== null) return this;
        } if (JThrowable.pending !== null) return this;
        return this;
    }
    

    static getInstance(): TouchScreenFactory | null {
        return TouchScreenFactory.SINGLETON;
    }
    

    setMultiTouch(multiTouch: bool): void {
        if (JThrowable.pending !== null) return;
        this.multiTouch = multiTouch;
    }
    

    isMultiTouch(): bool {
        return this.multiTouch;
    }
    

    setTouch(touch: bool): void {
        if (JThrowable.pending !== null) return;
        this.touch = touch;
    }
    

    isTouch(): bool {
        return this.touch;
    }
    

    setMultiTouchDistinct(multiTouchDistinct: bool): void {
        if (JThrowable.pending !== null) return;
        this.multiTouchDistinct = multiTouchDistinct;
    }
    

    isMultiTouchDistinct(): bool {
        return this.multiTouchDistinct;
    }
    

    setTouchScreenType(touchScreenType: TouchScreenType | null): void {
        if (JThrowable.pending !== null) return;
        this.touchScreenType = touchScreenType;
    }
    

    getTouchScreenType(): TouchScreenType | null {
        return this.touchScreenType;
    }
    

    toString(): string | null {
        if (JThrowable.pending !== null) return null;
        let stringBuffer: StringMaker | null = new StringMaker().jinit_StringMaker_0(); if (JThrowable.pending !== null) return null;
        stringBuffer!.append("TouchScreen: "); if (JThrowable.pending !== null) return null;
        stringBuffer!.appendboolean(this.isTouch()); if (JThrowable.pending !== null) return null;
        stringBuffer!.append(" MultiTouch: "); if (JThrowable.pending !== null) return null;
        stringBuffer!.appendboolean(this.isMultiTouch()); if (JThrowable.pending !== null) return null;
        stringBuffer!.append(" Distinct MultiTouch: "); if (JThrowable.pending !== null) return null;
        stringBuffer!.appendboolean(this.isMultiTouchDistinct()); if (JThrowable.pending !== null) return null;
        stringBuffer!.append(" TouchScreenType: "); if (JThrowable.pending !== null) return null;
        stringBuffer!.append(jnp<StringUtil | null>(StringUtil.getInstance()).toString1(this.getTouchScreenType())); if (JThrowable.pending !== null) return null;
        return JObject.jtoString(stringBuffer);
    }
}

