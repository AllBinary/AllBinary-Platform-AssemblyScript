/*
 * 
 * AllBinary Open License Version 1 
 * Copyright (c) 2025 AllBinary 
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
// package org.apache.xmlrpc
// import org.allbinary.util.BasicArrayList
// import org.allbinary.util.BasicArrayListD
// import org.allbinary.logic.NullUtil

@global export class NullXmlRpcHandler extends JObject implements XmlRpcHandler {

    jclassName(): string {
        return "org.apache.xmlrpc.NullXmlRpcHandler";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (NullXmlRpcHandler.jclinitDone) return;
        const jsaved = JThrowable.take(); NullXmlRpcHandler.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        NullXmlRpcHandler.jclinitDone = true;
        NullXmlRpcHandler.jclinit_NULL_XML_RPC_HANDLER(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_NULL_XML_RPC_HANDLER: NullXmlRpcHandler | null = null;
    static get NULL_XML_RPC_HANDLER(): NullXmlRpcHandler | null {
        NullXmlRpcHandler.jclinit();
        return NullXmlRpcHandler.jv_NULL_XML_RPC_HANDLER;
    }
    static set NULL_XML_RPC_HANDLER(value: NullXmlRpcHandler | null) {
        NullXmlRpcHandler.jclinit();
        NullXmlRpcHandler.jv_NULL_XML_RPC_HANDLER = value;
    }
    static jclinit_NULL_XML_RPC_HANDLER(): void {
        NullXmlRpcHandler.jv_NULL_XML_RPC_HANDLER = new NullXmlRpcHandler().jinit_NullXmlRpcHandler_0();
    }

    jinit_NullXmlRpcHandler_0(): NullXmlRpcHandler {
        super.jinit_JObject_0();
        return this;
    }
    

    execute(method: string | null, params: BasicArrayList | null): Object | null {
        if (JThrowable.pending !== null) return null;
        return jnp<NullUtil | null>(NullUtil.getInstance()).NULL_OBJECT;
    }
}

