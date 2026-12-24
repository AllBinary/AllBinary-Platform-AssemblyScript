// Generated Code Do Not Modify
// package org.apache.xmlrpc

@global export class XmlRpcException extends JException {

    jclassName(): string {
        return "org.apache.xmlrpc.XmlRpcException";
    }
    

    jinit_XmlRpcException_2(code: i32, message: string | null): XmlRpcException {
        if (JThrowable.pending !== null) return this;
        super.jinit_JException_1(message);
        return this;
    }
}

