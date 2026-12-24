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
// package org.allbinary.logic.java.bool
// import org.allbinary.TsUtil
// import org.allbinary.logic.string.StringMaker
// import org.allbinary.logic.string.StringValidationUtil

@global export class BooleanUtil extends JObject {

    jclassName(): string {
        return "org.allbinary.logic.java.bool.BooleanUtil";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (BooleanUtil.jclinitDone) return;
        const jsaved = JThrowable.take(); BooleanUtil.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        BooleanUtil.jclinitDone = true;
        BooleanUtil.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: BooleanUtil | null = null;
    static get instance(): BooleanUtil | null {
        BooleanUtil.jclinit();
        return BooleanUtil.jv_instance;
    }
    static set instance(value: BooleanUtil | null) {
        BooleanUtil.jclinit();
        BooleanUtil.jv_instance = value;
    }
    static jclinit_instance(): void {
        BooleanUtil.jv_instance = new BooleanUtil().jinit_BooleanUtil_0();
    }
    tsUtil: TsUtil | null = null;

    jfields_BooleanUtil(): void {
    this.tsUtil = TsUtil.getInstance();
    }
    

    static getInstance(): BooleanUtil | null {
        return BooleanUtil.instance;
    }
    

    jinit_BooleanUtil_0(): BooleanUtil {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        this.jfields_BooleanUtil();
        return this;
    }
    

    getFromString(booleanString: string | null): bool {
        if (JThrowable.pending !== null) return false;
        let stringValidationUtil: StringValidationUtil | null = StringValidationUtil.getInstance(); if (JThrowable.pending !== null) return false;
        let booleanFactory: BooleanFactory | null = BooleanFactory.getInstance(); if (JThrowable.pending !== null) return false;
        if (stringValidationUtil!.isEmpty(booleanString)) { if (JThrowable.pending !== null) return false;
            return false;
        } if (JThrowable.pending !== null) return false;
        let booleanStringLowerCase: string | null = JString.toLowerCase0(booleanString); if (JThrowable.pending !== null) return false;
        if (this.tsUtil!.compareTo(booleanStringLowerCase, booleanFactory!.TRUE_STRING) == 0) { if (JThrowable.pending !== null) return false;
            return true;
        } else { if (JThrowable.pending !== null) return false; if (this.tsUtil!.compareTo(booleanStringLowerCase, booleanFactory!.FALSE_STRING) == 0) { if (JThrowable.pending !== null) return false;
            return false;
        } else { if (JThrowable.pending !== null) return false;
            { JThrowable.raise(new JException().jinit_JException_1("Invalid booleanString - Must be true or false")); return false; }
        } } if (JThrowable.pending !== null) return false;
        return false;
    }
    

    isStringBoolean(booleanString: string | null): bool {
        if (JThrowable.pending !== null) return false;
        let booleanFactory: BooleanFactory | null = BooleanFactory.getInstance(); if (JThrowable.pending !== null) return false;
        let booleanStringLowerCase: string | null = JString.toLowerCase0(booleanString); if (JThrowable.pending !== null) return false;
        if (JString.compareTo1(booleanStringLowerCase, booleanFactory!.TRUE_STRING) == 0 || JString.compareTo1(booleanStringLowerCase, booleanFactory!.FALSE_STRING) == 0) { if (JThrowable.pending !== null) return false;
            return true;
        } if (JThrowable.pending !== null) return false;
        return false;
    }
    

    toStringFromBooleanArray(booleanArray: StaticArray<bool> | null): string | null {
        if (JThrowable.pending !== null) return null;
        let stringMaker: StringMaker | null = new StringMaker().jinit_StringMaker_0(); if (JThrowable.pending !== null) return null;
        let size: i32 = booleanArray!.length;
        for (let index: i32 = 0; index < size; index++) {
            stringMaker!.appendboolean(JArrays.get(booleanArray, index)); if (JThrowable.pending !== null) return null;
        } if (JThrowable.pending !== null) return null;
        return JObject.jtoString(stringMaker);
    }
}

