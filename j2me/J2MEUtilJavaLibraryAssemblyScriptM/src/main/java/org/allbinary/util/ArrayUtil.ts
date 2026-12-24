// Generated Code Do Not Modify
// package org.allbinary.util
// import jsinterop.annotations.JsType
// import org.allbinary.logic.math.MathUtil
// import org.allbinary.logic.string.StringMaker
// import org.allbinary.logic.string.StringUtil
// import org.allbinary.string.CommonSeps
// import jsinterop.annotations.JsMethod

@global export class ArrayUtil extends JObject {

    jclassName(): string {
        return "org.allbinary.util.ArrayUtil";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (ArrayUtil.jclinitDone) return;
        const jsaved = JThrowable.take(); ArrayUtil.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        ArrayUtil.jclinitDone = true;
        ArrayUtil.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: ArrayUtil | null = null;
    static get instance(): ArrayUtil | null {
        ArrayUtil.jclinit();
        return ArrayUtil.jv_instance;
    }
    static set instance(value: ArrayUtil | null) {
        ArrayUtil.jclinit();
        ArrayUtil.jv_instance = value;
    }
    static jclinit_instance(): void {
        ArrayUtil.jv_instance = new ArrayUtil().jinit_ArrayUtil_0();
    }
    mathUtil: MathUtil | null = null;

    jfields_ArrayUtil(): void {
    this.mathUtil = MathUtil.getInstance();
    }

    jinit_ArrayUtil_0(): ArrayUtil {
        super.jinit_JObject_0();
        this.jfields_ArrayUtil();
        return this;
    }
    

    static getInstance(): ArrayUtil | null {
        return ArrayUtil.instance;
    }
    

    copyOf(original: StaticArray<Object | null> | null, newLength: i32): StaticArray<Object | null> | null {
        if (JThrowable.pending !== null) return null;
        return this.copyOfType(original, newLength, JObject.jclassOf(original));
    }
    

    copyOfType(original: StaticArray<Object | null> | null, newLength: i32, newType: JClass | null): StaticArray<Object | null> | null {
        if (JThrowable.pending !== null) return null;
        let copy: StaticArray<Object | null> | null = new StaticArray<Object | null>(newLength);
        JSystem.arraycopy(original, 0, copy, 0, this.mathUtil!.min(original!.length, newLength)); if (JThrowable.pending !== null) return null;
        return copy;
    }
    

    copyOfbyte(original: StaticArray<i8> | null, newLength: i32): StaticArray<i8> | null {
        if (JThrowable.pending !== null) return null;
        let copy: StaticArray<i8> | null = new StaticArray<i8>(newLength);
        JSystem.arraycopy(original, 0, copy, 0, this.mathUtil!.min(original!.length, newLength)); if (JThrowable.pending !== null) return null;
        return copy;
    }
    

    copyOfshort(original: StaticArray<i16> | null, newLength: i32): StaticArray<i16> | null {
        if (JThrowable.pending !== null) return null;
        let copy: StaticArray<i16> | null = new StaticArray<i16>(newLength);
        JSystem.arraycopy(original, 0, copy, 0, this.mathUtil!.min(original!.length, newLength)); if (JThrowable.pending !== null) return null;
        return copy;
    }
    

    copyOfint(original: StaticArray<i32> | null, newLength: i32): StaticArray<i32> | null {
        if (JThrowable.pending !== null) return null;
        let copy: StaticArray<i32> | null = new StaticArray<i32>(newLength);
        JSystem.arraycopy(original, 0, copy, 0, this.mathUtil!.min(original!.length, newLength)); if (JThrowable.pending !== null) return null;
        return copy;
    }
    

    copyOflong(original: StaticArray<i64> | null, newLength: i32): StaticArray<i64> | null {
        if (JThrowable.pending !== null) return null;
        let copy: StaticArray<i64> | null = new StaticArray<i64>(newLength);
        JSystem.arraycopy(original, 0, copy, 0, this.mathUtil!.min(original!.length, newLength)); if (JThrowable.pending !== null) return null;
        return copy;
    }
    

    copyOfchar(original: StaticArray<u16> | null, newLength: i32): StaticArray<u16> | null {
        if (JThrowable.pending !== null) return null;
        let copy: StaticArray<u16> | null = new StaticArray<u16>(newLength);
        JSystem.arraycopy(original, 0, copy, 0, this.mathUtil!.min(original!.length, newLength)); if (JThrowable.pending !== null) return null;
        return copy;
    }
    

    copyOffloat(original: StaticArray<f32> | null, newLength: i32): StaticArray<f32> | null {
        if (JThrowable.pending !== null) return null;
        let copy: StaticArray<f32> | null = new StaticArray<f32>(newLength);
        JSystem.arraycopy(original, 0, copy, 0, this.mathUtil!.min(original!.length, newLength)); if (JThrowable.pending !== null) return null;
        return copy;
    }
    

    copyOfdouble(original: StaticArray<f64> | null, newLength: i32): StaticArray<f64> | null {
        if (JThrowable.pending !== null) return null;
        let copy: StaticArray<f64> | null = new StaticArray<f64>(newLength);
        JSystem.arraycopy(original, 0, copy, 0, this.mathUtil!.min(original!.length, newLength)); if (JThrowable.pending !== null) return null;
        return copy;
    }
    

    copyOfboolean(original: StaticArray<bool> | null, newLength: i32): StaticArray<bool> | null {
        if (JThrowable.pending !== null) return null;
        let copy: StaticArray<bool> | null = new StaticArray<bool>(newLength);
        JSystem.arraycopy(original, 0, copy, 0, this.mathUtil!.min(original!.length, newLength)); if (JThrowable.pending !== null) return null;
        return copy;
    }
    

    reverse(intArray: StaticArray<i32> | null): void {
        if (JThrowable.pending !== null) return;
        let length: i32 = intArray!.length - 1;
        let temp: i32 = 0;
        let size: i32 = length / 2; if (JThrowable.pending !== null) return;
        for (let index: i32 = 0; index <= size; index++) {
            temp = JArrays.get(intArray, index); if (JThrowable.pending !== null) return;
            JArrays.put(intArray, index, JArrays.get(intArray, length - index)); if (JThrowable.pending !== null) return;
            JArrays.put(intArray, length - index, temp); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
    

    flip(intArray: StaticArray<i32> | null, width: i32, height: i32): void {
        if (JThrowable.pending !== null) return;
        let length: i32 = height - 1;
        let temp: i32 = 0;
        let index: i32 = 0;
        let rowIndex: i32 = 0;
        for (let y: i32 = 0; (y <= length / 2) && JThrowable.pending === null; y++) {
            for (let x: i32 = 0; x < width; x++) {
                rowIndex = ((length - y) * width);
                index = x + (y * width);
                temp = JArrays.get(intArray, index); if (JThrowable.pending !== null) return;
                JArrays.put(intArray, index, JArrays.get(intArray, rowIndex + x)); if (JThrowable.pending !== null) return;
                JArrays.put(intArray, rowIndex + x, temp); if (JThrowable.pending !== null) return;
            } if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
    

    toStringFromTwoDimensionaArray(twoDimensionalIntArray: StaticArray<StaticArray<i32> | null> | null): string | null {
        if (JThrowable.pending !== null) return null;
        let stringBuffer: StringMaker | null = new StringMaker().jinit_StringMaker_0(); if (JThrowable.pending !== null) return null;
        let commonSeps: CommonSeps | null = CommonSeps.getInstance(); if (JThrowable.pending !== null) return null;
        let endIndex: i32 = twoDimensionalIntArray!.length;
        let endIndex2: i32 = JArrays.lenp(JArrays.get(twoDimensionalIntArray, 0)); if (JThrowable.pending !== null) return null;
        for (let index: i32 = 0; index < endIndex; index++) {
            stringBuffer!.append(commonSeps!.BRACE_OPEN); if (JThrowable.pending !== null) return null;
            for (let index2: i32 = 0; index2 < endIndex2; index2++) {
                stringBuffer!.appendint((<i32>(JArrays.get(JArrays.get(twoDimensionalIntArray, index), index2)))); if (JThrowable.pending !== null) return null;
                stringBuffer!.append(commonSeps!.COMMA_SEP); if (JThrowable.pending !== null) return null;
            } if (JThrowable.pending !== null) return null;
            stringBuffer!.append(commonSeps!.BRACE_CLOSE); if (JThrowable.pending !== null) return null;
            stringBuffer!.append(commonSeps!.NEW_LINE); if (JThrowable.pending !== null) return null;
        } if (JThrowable.pending !== null) return null;
        return JObject.jtoString(stringBuffer);
    }
    

    toStringFromObjectArray(objectArray: StaticArray<Object | null> | null): string | null {
        if (JThrowable.pending !== null) return null;
        let stringBuffer: StringMaker | null = new StringMaker().jinit_StringMaker_0(); if (JThrowable.pending !== null) return null;
        let commonSeps: CommonSeps | null = CommonSeps.getInstance(); if (JThrowable.pending !== null) return null;
        for (let index: i32 = 0; index < objectArray!.length; index++) {
            stringBuffer!.append(jnp<StringUtil | null>(StringUtil.getInstance()).toString1(JArrays.get(objectArray, index))); if (JThrowable.pending !== null) return null;
            stringBuffer!.append(commonSeps!.COMMA_SEP); if (JThrowable.pending !== null) return null;
        } if (JThrowable.pending !== null) return null;
        return JObject.jtoString(stringBuffer);
    }
    

    toStringFromByteArray(byteArray: StaticArray<i8> | null): string | null {
        if (JThrowable.pending !== null) return null;
        let stringBuffer: StringMaker | null = new StringMaker().jinit_StringMaker_0(); if (JThrowable.pending !== null) return null;
        let commonSeps: CommonSeps | null = CommonSeps.getInstance(); if (JThrowable.pending !== null) return null;
        for (let index: i32 = 0; index < byteArray!.length; index++) {
            stringBuffer!.appendbyte(JArrays.get(byteArray, index)); if (JThrowable.pending !== null) return null;
            stringBuffer!.append(commonSeps!.COMMA_SEP); if (JThrowable.pending !== null) return null;
        } if (JThrowable.pending !== null) return null;
        return JObject.jtoString(stringBuffer);
    }
}

