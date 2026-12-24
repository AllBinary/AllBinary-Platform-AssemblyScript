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

@global export class LicensingException extends JException {

    jclassName(): string {
        return "org.allbinary.logic.system.security.licensing.LicensingException";
    }
    static readonly serialVersionUID: i64 = (<i64>1);
    

    jinit_LicensingException_0(): LicensingException {
        if (JThrowable.pending !== null) return this;
        super.jinit_JException_0();
        return this;
    }
    

    jinit_LicensingException_1(msg: string | null): LicensingException {
        if (JThrowable.pending !== null) return this;
        super.jinit_JException_1(msg);
        return this;
    }
}

