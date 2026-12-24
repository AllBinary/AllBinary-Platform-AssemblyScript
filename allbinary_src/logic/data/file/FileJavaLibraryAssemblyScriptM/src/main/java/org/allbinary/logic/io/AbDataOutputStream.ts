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
// package org.allbinary.logic.io
// import java.io.DataOutputStream
// import java.io.OutputStream

@global export class AbDataOutputStream extends JDataOutputStream {

    jclassName(): string {
        return "org.allbinary.logic.io.AbDataOutputStream";
    }
    

    jinit_AbDataOutputStream_1(out: JOutputStream | null): AbDataOutputStream {
        if (JThrowable.pending !== null) return this;
        super.jinit_JDataOutputStream_1(out);
        return this;
    }
}

