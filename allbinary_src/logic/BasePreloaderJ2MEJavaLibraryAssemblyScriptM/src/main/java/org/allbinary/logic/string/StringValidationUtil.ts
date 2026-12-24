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
// package org.allbinary.logic.string
// import org.allbinary.TsUtil

@global export class StringValidationUtil extends JObject {

    jclassName(): string {
        return "org.allbinary.logic.string.StringValidationUtil";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (StringValidationUtil.jclinitDone) return;
        const jsaved = JThrowable.take(); StringValidationUtil.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        StringValidationUtil.jclinitDone = true;
        StringValidationUtil.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: StringValidationUtil | null = null;
    static get instance(): StringValidationUtil | null {
        StringValidationUtil.jclinit();
        return StringValidationUtil.jv_instance;
    }
    static set instance(value: StringValidationUtil | null) {
        StringValidationUtil.jclinit();
        StringValidationUtil.jv_instance = value;
    }
    static jclinit_instance(): void {
        StringValidationUtil.jv_instance = new StringValidationUtil().jinit_StringValidationUtil_0();
    }
    stringUtil: StringUtil | null = null;
    tsUtil: TsUtil | null = null;

    jfields_StringValidationUtil(): void {
    this.stringUtil = StringUtil.getInstance();
    this.tsUtil = TsUtil.getInstance();
    }
    

    static getInstance(): StringValidationUtil | null {
        return StringValidationUtil.instance;
    }
    

    jinit_StringValidationUtil_0(): StringValidationUtil {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        this.jfields_StringValidationUtil();
        return this;
    }
    

    containsSpaces(value: string | null): bool {
        if (JThrowable.pending !== null) return false;
        if (JString.indexOf1(value, (<u16>0x20)) >= 0) { if (JThrowable.pending !== null) return false;
            return true;
        } if (JThrowable.pending !== null) return false;
        return false;
    }
    

    isNumber(value: string | null): bool {
        if (JThrowable.pending !== null) return false;
        let numberOfDecimalPoints: i32 = 0;
        for (let index: i32 = 0; (index < JString.length0(value)) && JThrowable.pending === null; index++) {
            let digit: u16 = JString.charAt1(value, index); if (JThrowable.pending !== null) return false;
            if (!this.isNumberFromChar(digit) && digit != (<u16>0x2E)) { if (JThrowable.pending !== null) return false;
                return false;
            } if (JThrowable.pending !== null) return false;
            if (digit == (<u16>0x2E)) {
                numberOfDecimalPoints++;
                if (numberOfDecimalPoints > 1) {
                    return false;
                }
            }
        } if (JThrowable.pending !== null) return false;
        return true;
    }
    

    isNumberFromChar(digit: u16): bool {
        if (digit != (<u16>0x30) && digit != (<u16>0x31) && digit != (<u16>0x32) && digit != (<u16>0x33) && digit != (<u16>0x34) && digit != (<u16>0x35) && digit != (<u16>0x36) && digit != (<u16>0x37) && digit != (<u16>0x38) && digit != (<u16>0x39)) {
            return false;
        }
        return true;
    }
    

    isValidRequired(value: string | null, min_: i32, max_: i32): bool {
        if (JThrowable.pending !== null) return false;
        if (JString.length0(value) < min_ || JString.length0(value) > max_) { if (JThrowable.pending !== null) return false;
            return false;
        } if (JThrowable.pending !== null) return false;
        return true;
    }
    

    isValidRequiredNumber(value: string | null, min_: i32, max_: i32): bool {
        if (JThrowable.pending !== null) return false;
        if (this.isEmpty(value) || JString.length0(value) < min_ || JString.length0(value) > max_) { if (JThrowable.pending !== null) return false;
            return false;
        } if (JThrowable.pending !== null) return false;
        if (!this.isNumber(value)) { if (JThrowable.pending !== null) return false;
            return false;
        } if (JThrowable.pending !== null) return false;
        return true;
    }
    

    isValidNotRequired(value: string | null, min_: i32, max_: i32): bool {
        if (JThrowable.pending !== null) return false;
        if (JString.length0(value) > 0) { if (JThrowable.pending !== null) return false;
            if (JString.length0(value) < min_ || JString.length0(value) > max_) { if (JThrowable.pending !== null) return false;
                return false;
            } if (JThrowable.pending !== null) return false;
        } if (JThrowable.pending !== null) return false;
        return true;
    }
    

    isValidNotRequiredNumber(value: string | null, min_: i32, max_: i32): bool {
        if (JThrowable.pending !== null) return false;
        if (JString.length0(value) > 0) { if (JThrowable.pending !== null) return false;
            if (this.tsUtil!.compareTo(value, this.stringUtil!.NULL_STRING) == 0 || JString.length0(value) < min_ || JString.length0(value) > max_) { if (JThrowable.pending !== null) return false;
                return false;
            } if (JThrowable.pending !== null) return false;
            if (!this.isNumber(value)) { if (JThrowable.pending !== null) return false;
                return false;
            } if (JThrowable.pending !== null) return false;
        } if (JThrowable.pending !== null) return false;
        return true;
    }
    

    isEmpty(string: string | null): bool {
        if (JThrowable.pending !== null) return false;
        if (this.tsUtil!.compareTo(string, this.stringUtil!.NULL_STRING) != 0 && this.tsUtil!.compareTo(string, this.stringUtil!.EMPTY_STRING) != 0) { if (JThrowable.pending !== null) return false;
            return false;
        } else { if (JThrowable.pending !== null) return false;
            return true;
        } if (JThrowable.pending !== null) return false;
        return false;
    }
}

