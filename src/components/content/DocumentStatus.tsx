import React from 'react';
import { Tabs, TabsList } from '@/tabs';
import { Dialog, DialogTrigger } from '@/dialog';
import { ChevronRightIcon } from 'lucide-react';
import { Separator } from '@/separator';
import { StatusProps } from '../../types/types';
import { sendGAEvent } from '../../lib/gtmService';
import { toLink } from '../../lib/hosts';

export const DocumentStatus = ({ id, title, statuses, selectedSchema, onStatusClick }: StatusProps) => {
  const filteredStatuses = statuses.filter((status) => status.url[selectedSchema] !== '');

  return (
    <Dialog>
      <div className="min-w-[300px] h-64 p-4 flex-1 grow flex flex-col items-start relative">
        <Tabs defaultValue={filteredStatuses[0]?.label.toLowerCase()} className="w-full">
          <TabsList className="flex flex-col w-full bg-transparent p-0">
            {filteredStatuses.map((status, index) => (
              <React.Fragment key={status.label}>
                <div className="flex items-center w-full">
                  <div className="p-2">
                    <DialogTrigger asChild>
                      <div
                        className="inline-flex items-center justify-center p-2 rounded-xl border border-[#e2e3e7] cursor-pointer"
                        onClick={() => {
                          sendGAEvent({
                            event: 'document_qr_click',
                            document_qr_title: title,
                            document_qr_schema: selectedSchema,
                            document_qr_status: status.label,
                          });
                          onStatusClick({
                            url: toLink(status.url[selectedSchema]),
                            documentId: id,
                            label: status.label,
                            documentTitle: title,
                          });
                        }}
                      >
                        <div className="w-4 h-4 flex items-center justify-center">
                          <img className="w-[13px] h-[13px]" alt="Qrcode" src="/qrcode.svg" id="qr-code-icon" />
                        </div>
                      </div>
                    </DialogTrigger>
                  </div>

                  <img className="self-stretch" alt="Padded frame" src="/padded-frame.svg" />

                  <a
                    href={toLink(status.url[selectedSchema])}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex min-w-[180px] items-center p-2 flex-1 justify-between rounded-lg"
                    onClick={() =>
                      sendGAEvent({
                        event: 'document_type',
                        document_title: title,
                        document_schema: selectedSchema,
                        document_status: status.label,
                      })
                    }
                  >
                    <span className="font-h5 font-bold text-app-primary">{status.label}</span>
                    <ChevronRightIcon className="w-4 h-4" />
                  </a>
                </div>

                {index < filteredStatuses.length - 1 && <Separator className="w-full" />}
              </React.Fragment>
            ))}
          </TabsList>
        </Tabs>
      </div>
    </Dialog>
  );
};
