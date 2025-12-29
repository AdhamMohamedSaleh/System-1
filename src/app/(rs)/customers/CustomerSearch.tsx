import Form from "next/form"
import { Input } from "@/components/ui/input"
import SearchButton from "@/components/SearchButton"

export default function CustomerSearch({ searchText = "@" }: { searchText?: string }) {
    return (
        <Form
            action="/customers"
            className="flex gap-2 items-center"
        >
            <Input
                name="searchText"
                type="text"
                placeholder="Search Customers"
                className="w-full"
                autoFocus
                defaultValue={searchText}
            />
            <SearchButton />
        </Form>
    )
}