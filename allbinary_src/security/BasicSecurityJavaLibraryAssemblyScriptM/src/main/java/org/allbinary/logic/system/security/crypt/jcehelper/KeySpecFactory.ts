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
// package org.allbinary.logic.system.security.crypt.jcehelper
// import java.security.spec.KeySpec
// import javax.crypto.spec.DESKeySpec
// import javax.crypto.spec.DESedeKeySpec
// import org.allbinary.TsUtil
// import org.allbinary.logic.communication.log.PreLogUtil
// import org.allbinary.string.CommonStrings

@global export class KeySpecFactory extends JObject {

    jclassName(): string {
        return "org.allbinary.logic.system.security.crypt.jcehelper.KeySpecFactory";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (KeySpecFactory.jclinitDone) return;
        const jsaved = JThrowable.take(); KeySpecFactory.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        KeySpecFactory.jclinitDone = true;
        KeySpecFactory.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: KeySpecFactory | null = null;
    static get instance(): KeySpecFactory | null {
        KeySpecFactory.jclinit();
        return KeySpecFactory.jv_instance;
    }
    static set instance(value: KeySpecFactory | null) {
        KeySpecFactory.jclinit();
        KeySpecFactory.jv_instance = value;
    }
    static jclinit_instance(): void {
        KeySpecFactory.jv_instance = new KeySpecFactory().jinit_KeySpecFactory_0();
    }
    DES: string | null = null;
    DESEDE: string | null = null;
    BLOWFISH: string | null = null;

    jfields_KeySpecFactory(): void {
    this.DES = "DES";
    this.DESEDE = "DESede";
    this.BLOWFISH = "Blowfish";
    }
    

    static getInstance(): KeySpecFactory | null {
        return KeySpecFactory.instance;
    }
    

    jinit_KeySpecFactory_0(): KeySpecFactory {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        this.jfields_KeySpecFactory();
        return this;
    }
    

    getInstance2(algorithm: string | null, keyData: StaticArray<i8> | null): KeySpec | null {
        if (JThrowable.pending !== null) return null;
        do {
            let tsUtil: TsUtil | null = TsUtil.getInstance(); if (JThrowable.pending !== null) break;
            if (jnn(tsUtil).compareTo(algorithm, this.DES) == 0) { if (JThrowable.pending !== null) break;
                { const jrv = new DESKeySpec().jinit_DESKeySpec_1(keyData); if (JThrowable.pending !== null) break; return jrv; }
            } else { if (JThrowable.pending !== null) break; if (jnn(tsUtil).compareTo(algorithm, this.DESEDE) == 0) { if (JThrowable.pending !== null) break;
                { const jrv = new DESedeKeySpec().jinit_DESedeKeySpec_1(keyData); if (JThrowable.pending !== null) break; return jrv; }
            } else { if (JThrowable.pending !== null) break;
                { JThrowable.raise(new JRuntimeException().jinit_JRuntimeException_0()); break; }
            } } if (JThrowable.pending !== null) break;
        } while (false); if (JThrowable.pending != null && JThrowable.pending !== JThrowable.RETURN_SIGNAL) {
            let e: JException | null = changetype<JException | null>(JThrowable.take());
            let commonStrings: CommonStrings | null = CommonStrings.getInstance(); if (JThrowable.pending !== null) return null;
            PreLogUtil.putOE(commonStrings!.EXCEPTION, this, commonStrings!.GET_INSTANCE, e); if (JThrowable.pending !== null) return null;
            { JThrowable.raise(new JRuntimeException().jinit_JRuntimeException_0()); return null; }
        } if (JThrowable.pending !== null) return null;
        return null;
    }
}

