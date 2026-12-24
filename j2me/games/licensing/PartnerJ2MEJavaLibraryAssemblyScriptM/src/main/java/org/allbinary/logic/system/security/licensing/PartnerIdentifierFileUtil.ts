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
// package org.allbinary.logic.system.security.licensing
// import java.io.InputStream
// import java.io.InputStreamReader
// import org.allbinary.data.resource.ResourceUtil
// import org.allbinary.logic.communication.log.LogUtil
// import org.allbinary.logic.string.StringUtil
// import org.allbinary.string.CommonStrings

@global export class PartnerIdentifierFileUtil extends JObject {

    jclassName(): string {
        return "org.allbinary.logic.system.security.licensing.PartnerIdentifierFileUtil";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (PartnerIdentifierFileUtil.jclinitDone) return;
        const jsaved = JThrowable.take(); PartnerIdentifierFileUtil.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        PartnerIdentifierFileUtil.jclinitDone = true;
        PartnerIdentifierFileUtil.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: PartnerIdentifierFileUtil | null = null;
    static get instance(): PartnerIdentifierFileUtil | null {
        PartnerIdentifierFileUtil.jclinit();
        return PartnerIdentifierFileUtil.jv_instance;
    }
    static set instance(value: PartnerIdentifierFileUtil | null) {
        PartnerIdentifierFileUtil.jclinit();
        PartnerIdentifierFileUtil.jv_instance = value;
    }
    static jclinit_instance(): void {
        PartnerIdentifierFileUtil.jv_instance = new PartnerIdentifierFileUtil().jinit_PartnerIdentifierFileUtil_0();
    }
    logUtil: LogUtil | null = null;
    FILE_NAME: string | null = null;

    jfields_PartnerIdentifierFileUtil(): void {
    this.logUtil = LogUtil.getInstance();
    this.FILE_NAME = "partner.txt";
    }

    jinit_PartnerIdentifierFileUtil_0(): PartnerIdentifierFileUtil {
        super.jinit_JObject_0();
        this.jfields_PartnerIdentifierFileUtil();
        return this;
    }
    

    static getInstance(): PartnerIdentifierFileUtil | null {
        return PartnerIdentifierFileUtil.instance;
    }
    

    get(): string | null {
        if (JThrowable.pending !== null) return null;
        do {
            let resourceUtil: ResourceUtil | null = ResourceUtil.getInstance(); if (JThrowable.pending !== null) break;
            let inputStream: JInputStream | null = jnn(resourceUtil).getResourceAsStream(this.FILE_NAME); if (JThrowable.pending !== null) break;
            let inputStreamReader: JInputStreamReader | null = new JInputStreamReader().jinit_JInputStreamReader_1(inputStream); if (JThrowable.pending !== null) break;
            let chars: StaticArray<u16> | null = new StaticArray<u16>(30);
            let size: i32 = jnn(inputStreamReader).read1(chars); if (JThrowable.pending !== null) break;
            let partnerString: string | null = jnn(StringUtil.getInstance()).EMPTY_STRING; if (JThrowable.pending !== null) break;
            if (size > 0) {
                { const jt = JString.new3(chars, 0, size); if (JThrowable.pending !== null) break; partnerString = jt; }; if (JThrowable.pending !== null) break;
            } if (JThrowable.pending !== null) break;
            jnn(inputStreamReader).close(); if (JThrowable.pending !== null) break;
            return partnerString;
        } while (false); if (JThrowable.pending != null && JThrowable.pending !== JThrowable.RETURN_SIGNAL) {
            let e: JException | null = changetype<JException | null>(JThrowable.take());
            let commonStrings: CommonStrings | null = CommonStrings.getInstance(); if (JThrowable.pending !== null) return null;
            this.logUtil!.put(commonStrings!.EXCEPTION, this, commonStrings!.GET, e); if (JThrowable.pending !== null) return null;
            return jnp<StringUtil | null>(StringUtil.getInstance()).NULL_STRING;
        } if (JThrowable.pending !== null) return null;
        return null;
    }
}

