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
// package org.allbinary.logic.system.security.crypt
// import org.allbinary.logic.NullUtil
// import org.allbinary.logic.communication.log.PreLogUtil
// import org.allbinary.logic.string.StringMaker
// import org.allbinary.logic.string.StringUtil
// import org.allbinary.logic.string.tokens.Tokenizer
// import org.allbinary.string.CommonSeps
// import org.allbinary.string.CommonStrings
// import org.allbinary.util.BasicArrayList
// import org.allbinary.util.BasicArrayListD

@global export class DatabaseEncoder extends JObject {

    jclassName(): string {
        return "org.allbinary.logic.system.security.crypt.DatabaseEncoder";
    }
    

    jinit_DatabaseEncoder_0(): DatabaseEncoder {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        return this;
    }
    

    static encode(value: StaticArray<i8> | null): string | null {
        if (JThrowable.pending !== null) return null;
        do {
            let array: StaticArray<i8> | null = value;
            let stringBuffer: StringMaker | null = new StringMaker().jinit_StringMaker_0(); if (JThrowable.pending !== null) break;
            for (let index: i32 = 0; (index < JArrays.len(array)) && JThrowable.pending === null; index++) {
                { const jarg1 = JObject.jtoString(new JByte().jinit_JByte_1(JArrays.getn(array, index))); if (JThrowable.pending !== null) break; jnn(stringBuffer).append(jarg1); } if (JThrowable.pending !== null) break;
                if (index < JArrays.len(array) - 1) { if (JThrowable.pending !== null) break;
                    { const jarg1 = jnn(CommonSeps.getInstance()).SPACE; if (JThrowable.pending !== null) break; jnn(stringBuffer).append(jarg1); } if (JThrowable.pending !== null) break;
                } if (JThrowable.pending !== null) break;
            } if (JThrowable.pending !== null) break;
            { const jrv = JObject.jtoString(stringBuffer); if (JThrowable.pending !== null) break; return jrv; }
        } while (false); if (JThrowable.pending != null && JThrowable.pending !== JThrowable.RETURN_SIGNAL) {
            let e: JException | null = changetype<JException | null>(JThrowable.take());
            let commonStrings: CommonStrings | null = CommonStrings.getInstance(); if (JThrowable.pending !== null) return null;
            PreLogUtil.putOE(commonStrings!.EXCEPTION, "DatabaseEncoder", "decode", e); if (JThrowable.pending !== null) return null;
            return jnp<StringUtil | null>(StringUtil.getInstance()).EMPTY_STRING;
        } if (JThrowable.pending !== null) return null;
        return null;
    }
    

    static decode(value: string | null): StaticArray<i8> | null {
        if (JThrowable.pending !== null) return null;
        do {
            let tokenizer: Tokenizer | null = new Tokenizer().jinit_Tokenizer_1(jnn(CommonSeps.getInstance()).SPACE); if (JThrowable.pending !== null) break;
            let vector: BasicArrayList | null = jnn(tokenizer).getTokensFromString(value, new BasicArrayListD().jinit_BasicArrayListD_0()); if (JThrowable.pending !== null) break;
            let size: i32 = jnn(vector).size(); if (JThrowable.pending !== null) break;
            let decode: StaticArray<i8> | null = new StaticArray<i8>(size);
            let byteOfData: string | null = null;
            for (let index: i32 = 0; index < size; index++) {
                { const jt = changetype<string | null>(JArrays.getn(jnn(vector).objectArray, index)); if (JThrowable.pending !== null) break; byteOfData = jt; }; if (JThrowable.pending !== null) break;
                JArrays.putn(decode, index, JByte.parseByte1(byteOfData)); if (JThrowable.pending !== null) break;
            } if (JThrowable.pending !== null) break;
            return decode;
        } while (false); if (JThrowable.pending != null && JThrowable.pending !== JThrowable.RETURN_SIGNAL) {
            let e: JException | null = changetype<JException | null>(JThrowable.take());
            let commonStrings: CommonStrings | null = CommonStrings.getInstance(); if (JThrowable.pending !== null) return null;
            PreLogUtil.putSE(commonStrings!.EXCEPTION, "DatabaseEncoder", "decode", e); if (JThrowable.pending !== null) return null;
            return jnp<NullUtil | null>(NullUtil.getInstance()).NULL_BYTE_ARRAY;
        } if (JThrowable.pending !== null) return null;
        return null;
    }
}

