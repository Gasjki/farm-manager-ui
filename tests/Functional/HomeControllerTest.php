<?php

declare(strict_types=1);

namespace App\Tests\Functional;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;

class HomeControllerTest extends BaseWebTestCase
{
    public function testHome(): void
    {
        $this->client->request(Request::METHOD_GET, '/');

        $response = $this->client->getResponse();
        $this->assertEquals(Response::HTTP_NOT_FOUND, $response->getStatusCode());
        $this->assertStringContainsString('The server returned a "404 Not Found"', $response->getContent());
    }
}
