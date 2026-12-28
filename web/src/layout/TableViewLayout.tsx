import { Button } from "@/components/ui/button";
import { Card, CardHeader } from "@/components/ui/card";
import {
    Empty,
    EmptyContent,
    EmptyDescription,
    EmptyHeader,
    EmptyMedia,
    EmptyTitle,
} from "@/components/ui/empty";
import { Marker, MarkerContent } from "@/components/ui/marker";
import { Link } from "react-router-dom";

function TableViewLayout({
    condition,
    emptyStateImage,
    emptyStateTitle,
    emptyStateDescription,
    emptyStateContent,
    addRoute,
    children,
    markerContent,
}: {
    condition: boolean;
    emptyStateImage: string;
    emptyStateTitle: string;
    emptyStateDescription: string;
    emptyStateContent: React.ReactNode;
    addRoute: string;
    children: React.ReactNode;
    markerContent: React.ReactNode;
}) {
    return (
        <Card className="p-4 py-6 gap-4 animate-fade-slide-in">
            <CardHeader className="p-0">
                <Marker variant="separator" className="mb-3">
                    <MarkerContent className="flex flex-row gap-3 items-center uppercase text-base text-mist-300">
                        <div className="flex flex-row gap-2 items-center uppercase text-base text-mist-300">
                            {markerContent}
                        </div>
                    </MarkerContent>
                </Marker>
            </CardHeader>

            {condition ? (
                <>
                    {children}

                    <Link to={addRoute}>
                        <Button className="capitalize px-5">
                            {emptyStateContent}
                        </Button>
                    </Link>
                </>
            ) : (
                <Empty className="p-4">
                    <EmptyHeader>
                        <EmptyMedia>
                            <img className="w-full" src={emptyStateImage} />
                        </EmptyMedia>
                    </EmptyHeader>
                    <EmptyTitle className="font-normal">{emptyStateTitle}</EmptyTitle>
                    <EmptyDescription className="max-w-md">
                        {emptyStateDescription}
                    </EmptyDescription>
                    <EmptyContent>
                        <Link to={addRoute}>
                            <Button className="capitalize px-5">
                                {emptyStateContent}
                            </Button>
                        </Link>
                    </EmptyContent>
                </Empty>
            )}
        </Card>
    );
}

export default TableViewLayout;
