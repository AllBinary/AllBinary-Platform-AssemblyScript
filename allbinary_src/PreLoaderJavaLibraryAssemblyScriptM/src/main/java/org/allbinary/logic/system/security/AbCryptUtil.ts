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
// package org.allbinary.logic.system.security
// import java.io.ByteArrayOutputStream
// import java.io.InputStream
// import org.allbinary.logic.io.StreamUtil
// import org.allbinary.logic.system.security.crypt.jcehelper.AbCrypt
// import org.allbinary.logic.system.security.crypt.jcehelper.KeySpecFactory

@global export class AbCryptUtil extends JObject {

    jclassName(): string {
        return "org.allbinary.logic.system.security.AbCryptUtil";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (AbCryptUtil.jclinitDone) return;
        const jsaved = JThrowable.take(); AbCryptUtil.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        AbCryptUtil.jclinitDone = true;
        AbCryptUtil.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: AbCryptUtil | null = null;
    static get instance(): AbCryptUtil | null {
        AbCryptUtil.jclinit();
        return AbCryptUtil.jv_instance;
    }
    static set instance(value: AbCryptUtil | null) {
        AbCryptUtil.jclinit();
        AbCryptUtil.jv_instance = value;
    }
    static jclinit_instance(): void {
        AbCryptUtil.jv_instance = new AbCryptUtil().jinit_AbCryptUtil_0();
    }
    streamUtil: StreamUtil | null = null;

    jfields_AbCryptUtil(): void {
    this.streamUtil = StreamUtil.getInstance();
    }
    

    static getInstance(): AbCryptUtil | null {
        return AbCryptUtil.instance;
    }
    

    jinit_AbCryptUtil_0(): AbCryptUtil {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        this.jfields_AbCryptUtil();
        return this;
    }
    

    decrypt(inputStream: JInputStream | null, key: string | null): StaticArray<i8> | null {
        if (JThrowable.pending !== null) return null;
        let outputStream: JByteArrayOutputStream | null = null;
        { let jrv_N67612: StaticArray<i8> | null = null;do {
            { const jt = changetype<JByteArrayOutputStream | null>(this.streamUtil!.get(inputStream, new JByteArrayOutputStream().jinit_JByteArrayOutputStream_0(), new StaticArray<i8>(16384))); if (JThrowable.pending !== null) break; outputStream = jt; }; if (JThrowable.pending !== null) break;
            let abCrypt: AbCrypt | null = new AbCrypt().jinit_AbCrypt_1(jnp<KeySpecFactory | null>(KeySpecFactory.getInstance()).DESEDE); if (JThrowable.pending !== null) break;
            abCrypt!.init(key); if (JThrowable.pending !== null) break;
            { jrv_N67612 = abCrypt!.decrypt(outputStream!.toByteArray()); if (JThrowable.pending === null) JThrowable.pending = JThrowable.RETURN_SIGNAL; break; }
        } while (false);
        { const jfin_N67615 = JThrowable.take();
            this.streamUtil!.close(outputStream); if (JThrowable.pending !== null) return null;
            this.streamUtil!.close(inputStream); if (JThrowable.pending !== null) return null; if (JThrowable.pending === null) JThrowable.pending = jfin_N67615;
        } if (JThrowable.pending === JThrowable.RETURN_SIGNAL) { JThrowable.pending = null; return jrv_N67612; } if (JThrowable.pending !== null) return null; }
        return null;
    }
}

