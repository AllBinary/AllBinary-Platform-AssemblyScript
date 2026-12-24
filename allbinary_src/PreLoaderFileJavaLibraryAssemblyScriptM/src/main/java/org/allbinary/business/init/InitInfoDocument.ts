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
// package org.allbinary.business.init
// import org.w3c.dom.Document

@global export class InitInfoDocument extends JObject {

    jclassName(): string {
        return "org.allbinary.business.init.InitInfoDocument";
    }
    initInfoDocument: Document | null = null;

    jfields_InitInfoDocument(): void {
    this.initInfoDocument = null;
    }
    

    jinit_InitInfoDocument_0(): InitInfoDocument {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        this.jfields_InitInfoDocument();
        return this;
    }
}

