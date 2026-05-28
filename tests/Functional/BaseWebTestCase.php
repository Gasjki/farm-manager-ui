<?php

declare(strict_types=1);

namespace App\Tests\Functional;

use Doctrine\ORM\EntityManagerInterface;
use Symfony\Bundle\FrameworkBundle\KernelBrowser;
use Symfony\Bundle\FrameworkBundle\Test\WebTestCase;
use Symfony\Component\DependencyInjection\ContainerInterface;

abstract class BaseWebTestCase extends WebTestCase
{
    protected KernelBrowser $client;
    protected ContainerInterface $container;
    protected ?EntityManagerInterface $entityManager;

    protected function setUp(): void
    {
        parent::setUp();
        $this->client = self::createClient(['debug' => false, 'environment' => 'test']);
        $this->client->disableReboot();
        $this->container = $this->client->getContainer();
        $this->entityManager = $this->container->get('doctrine.orm.entity_manager');
    }

    protected static function getKernelClass(): string
    {
        return \App\Kernel::class;
    }
}
